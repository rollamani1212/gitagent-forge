import 'dotenv/config';
import { query, loadAgent } from 'gitclaw';
import chalk from 'chalk';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Detect which API key is set.
 */
function detectApiKey() {
  if (process.env.GROQ_API_KEY) return 'GROQ_API_KEY';
  if (process.env.GEMINI_API_KEY) return 'GEMINI_API_KEY';
  if (process.env.OPENAI_API_KEY) return 'OPENAI_API_KEY';
  return null;
}

/**
 * Sleep for given milliseconds.
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Run a query with automatic retry on rate limits (up to maxRetries).
 */
async function queryWithRetry(options, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    let gotRateLimit = false;
    let fullText = '';

    for await (const msg of query(options)) {
      if (msg.type === 'system' && msg.subtype === 'error') {
        const content = msg.content || '';
        if (content.includes('429') || content.includes('RESOURCE_EXHAUSTED') || content.includes('quota') || content.includes('rate')) {
          gotRateLimit = true;
          break;
        }
        console.error(chalk.red(`\n✗ Error: ${content.slice(0, 300)}`));
      } else if (msg.type === 'delta' && msg.deltaType === 'text') {
        process.stdout.write(msg.content);
        fullText += msg.content;
      } else if (msg.type === 'assistant' && !fullText && msg.content) {
        process.stdout.write(msg.content);
        fullText = msg.content;
      } else if (msg.type === 'tool_use') {
        console.log(chalk.gray(`\n  🔧 Tool: ${msg.toolName}`));
      }
    }

    if (!gotRateLimit) return fullText;

    if (attempt < maxRetries) {
      const waitSec = 15 * attempt;
      console.log(chalk.yellow(`\n⏳ Rate limited. Retrying in ${waitSec}s... (attempt ${attempt}/${maxRetries})`));
      await sleep(waitSec * 1000);
    } else {
      console.log(chalk.yellow(`\n⚠️  Rate limit persists after ${maxRetries} retries.`));
      console.log(chalk.gray(`  Wait a minute and try again: npm start\n`));
      return '';
    }
  }
  return '';
}

async function main() {
  console.log(chalk.blue('\n🔨 GitAgent Forge - Loading...\n'));

  try {
    const agent = await loadAgent(__dirname);

    console.log(chalk.green('✓ Agent loaded successfully'));
    console.log(chalk.gray(`  Name: ${agent.manifest.name}`));
    console.log(chalk.gray(`  Version: ${agent.manifest.version}`));
    console.log(chalk.gray(`  Model: ${agent.manifest.model.preferred}`));
    console.log(chalk.gray(`  Skills: ${agent.skills.map(s => s.name).join(', ')}`));
    console.log(chalk.gray(`  Tools: ${agent.manifest.tools.join(', ')}`));
    console.log(chalk.gray(`  Session: ${agent.sessionId}\n`));

    const apiKey = detectApiKey();
    if (!apiKey) {
      console.log(chalk.yellow('⚠️  No API key found.'));
      console.log(chalk.gray('  Create a .env file with one of:'));
      console.log(chalk.gray('    GROQ_API_KEY=your-groq-key'));
      console.log(chalk.gray('    GEMINI_API_KEY=your-gemini-key\n'));
      console.log(chalk.blue('Agent info displayed above. To run the interactive demo:'));
      console.log(chalk.gray('  npm run demo\n'));
      return;
    }

    console.log(chalk.green(`✓ API key found (${apiKey})\n`));

    console.log(chalk.yellow('📋 Running example query...\n'));

    const prompt = `Analyze this agent idea and provide a structured design brief:

Agent idea: "An agent that helps developers review pull requests and suggest improvements"
Use case: Code quality automation

Respond with a YAML-formatted design brief containing:
- agent_role
- target_users
- problem_solved
- skills (2-4 skills, each with name and purpose)
- technical_stack
- demo_scenario
- wow_factor

Do NOT call any tools. Respond with text only.`;

    console.log(chalk.gray('─────────────────────────────────────────'));

    const result = await queryWithRetry({ prompt, dir: __dirname, maxTurns: 5 });

    console.log(chalk.gray('\n─────────────────────────────────────────'));

    if (result) {
      console.log(chalk.green('\n✓ Query completed successfully!'));
    }

    console.log(chalk.blue('\n🎉 GitAgent Forge is ready!\n'));
    console.log(chalk.white('To build a full agent interactively, run:'));
    console.log(chalk.gray('  npm run demo\n'));

  } catch (error) {
    console.error(chalk.red('\n✗ Error:'), error.message);
    process.exit(1);
  }
}

main().catch(console.error);
