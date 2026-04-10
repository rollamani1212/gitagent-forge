import 'dotenv/config';
import { query } from 'gitclaw';
import chalk from 'chalk';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function detectApiKey() {
  if (process.env.GROQ_API_KEY) return 'GROQ_API_KEY';
  if (process.env.GEMINI_API_KEY) return 'GEMINI_API_KEY';
  if (process.env.OPENAI_API_KEY) return 'OPENAI_API_KEY';
  return null;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Stream a query with automatic retry on rate limits.
 */
async function streamQueryWithRetry(prompt, dir, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    let gotRateLimit = false;
    let fullText = '';

    for await (const msg of query({ prompt, dir })) {
      switch (msg.type) {
        case 'delta':
          if (msg.deltaType === 'text') {
            process.stdout.write(msg.content);
            fullText += msg.content;
          }
          break;
        case 'assistant':
          if (!fullText && msg.content) {
            fullText = msg.content;
            process.stdout.write(msg.content);
          }
          break;
        case 'tool_use':
          console.log(chalk.gray(`\n  🔧 Using tool: ${msg.toolName}`));
          break;
        case 'tool_result':
          if (msg.isError) {
            console.log(chalk.red(`  ✗ Tool error: ${msg.content.slice(0, 200)}`));
          }
          break;
        case 'system':
          if (msg.subtype === 'error') {
            const content = msg.content || '';
            if (content.includes('429') || content.includes('rate') || content.includes('quota')) {
              gotRateLimit = true;
            } else {
              console.error(chalk.red(`\n✗ Error: ${content.slice(0, 300)}`));
            }
          }
          break;
      }
    }

    if (!gotRateLimit) {
      console.log('');
      return fullText;
    }

    if (attempt < maxRetries) {
      const waitSec = 15 * attempt;
      console.log(chalk.yellow(`\n⏳ Rate limited. Retrying in ${waitSec}s... (attempt ${attempt}/${maxRetries})`));
      await sleep(waitSec * 1000);
      console.log(chalk.gray('  Retrying now...'));
    } else {
      console.log(chalk.yellow(`\n⚠️  Rate limit persists. Wait a minute and try again: npm run demo\n`));
      return '';
    }
  }
  return '';
}

async function demo() {
  console.log(chalk.blue('\n╔════════════════════════════════════════╗'));
  console.log(chalk.blue('║   🔨 GitAgent Forge - Live Demo 🔨   ║'));
  console.log(chalk.blue('╚════════════════════════════════════════╝\n'));

  console.log(chalk.gray('This demo will walk you through building a complete GitAgent.\n'));
  console.log(chalk.yellow('  1️⃣  Describe your agent idea'));
  console.log(chalk.yellow('  2️⃣  AI analyzes & generates the full project'));
  console.log(chalk.yellow('  3️⃣  Complete GitAgent repo created!\n'));

  const apiKey = detectApiKey();
  if (!apiKey) {
    console.log(chalk.red('⚠️  No API key found!'));
    console.log(chalk.gray('  Create a .env file with one of:'));
    console.log(chalk.gray('    GROQ_API_KEY=your-groq-key'));
    console.log(chalk.gray('    GEMINI_API_KEY=your-gemini-key\n'));
    rl.close();
    process.exit(1);
  }

  console.log(chalk.green(`✓ API key loaded (${apiKey})\n`));

  try {
    console.log(chalk.blue('━━━ Step 1: Describe Your Agent ━━━\n'));

    const agentIdea = await ask(chalk.cyan('What should your agent do? '));
    const projectName = await ask(chalk.cyan('Project name (e.g., my-agent): '));

    const name = projectName || 'my-agent';

    console.log(chalk.gray('\n⏳ GitAgent Forge is working...\n'));
    console.log(chalk.gray('─────────────────────────────────────────'));

    const prompt = `You are GitAgent Forge, a meta-agent that builds other GitAgents.

The user wants to create a new GitAgent with this idea: "${agentIdea}"
Project name: "${name}"

## CRITICAL: GitAgent Spec v0.1.0 Rules

You MUST follow these rules EXACTLY or validation will fail:

### agent.yaml Rules:
- \`spec_version\` must be "0.1.0"
- \`name\`: kebab-case string (e.g., "code-reviewer")
- \`version\`: semver string (e.g., "1.0.0")
- \`description\`: clear string
- \`model\`: object with ONLY these allowed fields:
  - \`preferred\`: string (e.g., "groq:meta-llama/llama-4-scout-17b-16e-instruct")
  - \`fallback\`: array of strings (optional)
  - \`constraints\`: object with temperature/max_tokens (optional)
  - Do NOT add "parameters", "provider", or any other field under model!
- \`tools\`: array of kebab-case tool names. Each tool MUST have a matching file at tools/<tool-name>.yaml
- \`skills\`: array of kebab-case names matching pattern ^[a-z][a-z0-9-]*$ (e.g., "code-review", "suggest-fixes"). NEVER use PascalCase or camelCase!
- \`runtime\`: MUST be an object like { max_turns: 20, timeout: 120 }. NEVER a string!
- \`tags\`: array of strings (optional)

### SKILL.md Rules:
Each skill folder must contain a SKILL.md with YAML frontmatter wrapped in --- delimiters:
\`\`\`markdown
---
name: skill-name-here
description: What this skill does
allowed-tools: tool-one tool-two
---

# Skill Title

## Purpose
...

## Process
### Step 1: ...
### Step 2: ...

## Output
...
\`\`\`

### Tool Definition Rules:
Each tool referenced in agent.yaml must have a file at tools/<tool-name>.yaml:
\`\`\`yaml
name: tool-name
description: "What this tool does"
input_schema:
  type: object
  properties:
    input_field:
      type: string
      description: "Field description"
  required:
    - input_field
\`\`\`

## VALID EXAMPLE (follow this exact format):

agent.yaml:
\`\`\`yaml
spec_version: "0.1.0"
name: ${name}
version: 1.0.0
description: "Agent description here"
model:
  preferred: "groq:meta-llama/llama-4-scout-17b-16e-instruct"
  fallback:
    - "groq:llama-3.3-70b-versatile"
  constraints:
    temperature: 0.7
    max_tokens: 4000
tools:
  - code-analysis
  - report-generation
skills:
  - analyze-code
  - suggest-improvements
  - generate-report
runtime:
  max_turns: 15
  timeout: 120
tags:
  - code-quality
  - automation
\`\`\`

## YOUR TASK:

Please do the following IN ORDER:

1. **Analyze Requirements**: Break down the user's idea into 2-4 focused skills (kebab-case names only).

2. **Generate the Complete Project**: Use the write tool to create ALL files in "${name}/":
   - ${name}/agent.yaml (following the EXACT format above)
   - ${name}/SOUL.md (compelling agent identity with Core Identity, Expertise, Communication Style, Decision-Making sections)
   - ${name}/RULES.md (Must Always / Must Never sections)
   - ${name}/skills/<kebab-case-skill-name>/SKILL.md for each skill (with --- YAML frontmatter ---)
   - ${name}/tools/<tool-name>.yaml for each tool referenced in agent.yaml
   - ${name}/package.json (with gitclaw dependency, "type": "module")
   - ${name}/README.md (setup, usage, demo instructions)

3. **Validate**: Read back agent.yaml and verify all required fields exist.

IMPORTANT REMINDERS:
- Skill names MUST be kebab-case: "analyze-code" NOT "AnalyzeCode"
- Runtime MUST be an object: { max_turns: 15, timeout: 120 } NOT a string
- Model MUST only have preferred/fallback/constraints fields
- Every tool in agent.yaml MUST have a matching tools/<name>.yaml file
- SKILL.md MUST start with --- frontmatter ---
- Create real, complete files — no placeholders or TODOs
- Make the SOUL.md unique and memorable`;

    const result = await streamQueryWithRetry(prompt, __dirname);

    console.log(chalk.gray('─────────────────────────────────────────\n'));

    if (result) {
      console.log(chalk.blue('╔════════════════════════════════════════╗'));
      console.log(chalk.blue('║         🎉 Agent Ready! 🎉            ║'));
      console.log(chalk.blue('╚════════════════════════════════════════╝\n'));

      console.log(chalk.white('Next steps:'));
      console.log(chalk.gray(`  1. cd ${name}`));
      console.log(chalk.gray('  2. npx @open-gitagent/gitagent validate'));
      console.log(chalk.gray('  3. npx @open-gitagent/gitagent info'));
      console.log(chalk.gray('  4. npm install && npm start\n'));

      console.log(chalk.green('Your hackathon-ready GitAgent is complete! 🚀\n'));
    } else {
      console.log(chalk.yellow('Could not generate output. Try again later.\n'));
    }

  } catch (error) {
    console.error(chalk.red('\n✗ Demo error:'), error.message);
  } finally {
    rl.close();
  }
}

demo();
