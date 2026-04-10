---
name: generate-structure
description: Generates complete GitAgent project structure with all files (agent.yaml, SOUL.md, RULES.md, skills, package.json, code) from design brief
allowed-tools: file-generation yaml-validation text-processing
---

# Generate Structure Skill

## Purpose
Create a complete, working GitAgent project from a structured design brief.

## Input
- Agent design brief (YAML from analyze-requirements skill)
- Project name (string)
- Optional: Custom configuration overrides

## Process

### Step 1: Create Directory Structure
Generate folder hierarchy:
```
<project-name>/
├── agent.yaml
├── SOUL.md
├── RULES.md
├── skills/
│   ├── <skill-1>/
│   │   └── SKILL.md
│   ├── <skill-2>/
│   │   └── SKILL.md
│   └── <skill-3>/
│       └── SKILL.md
├── tools/
│   └── tool-definitions.yaml (if needed)
├── package.json
├── index.js
├── demo.js
└── README.md
```

### Step 2: Generate agent.yaml
Create specification-compliant configuration:
- `spec_version: "1.0"`
- `name`: From brief
- `version: "1.0.0"`
- `description`: From brief's problem_solved
- `model`: Anthropic Claude Sonnet 4
- `skills`: List skill folder names
- `tags`: Relevant hackathon tags

### Step 3: Write SOUL.md
Craft compelling agent identity:
- **Core Identity**: Role and philosophy
- **Expertise**: Domain-specific knowledge
- **Communication Style**: How it interacts
- **Decision-Making**: How it approaches problems

Make it unique and memorable (affects judging).

### Step 4: Write RULES.md
Define operational constraints:
- **Must Always**: Non-negotiable behaviors
- **Must Never**: Forbidden actions
- Keep practical and enforceable

### Step 5: Generate Skill Files
For each skill in brief:
- Create `skills/<skill-name>/SKILL.md`
- Include YAML frontmatter (name, description, allowed-tools)
- Write step-by-step instructions
- Add input/output specifications
- Include example usage
- Add error handling logic

### Step 6: Create package.json
Include:
- Project metadata (name, version, description)
- Dependencies: `gitclaw`, others from brief
- Scripts: `start`, `dev`, `demo`
- Node.js engine requirement

### Step 7: Write index.js
Create gitclaw runner:
```javascript
const { loadAgent } = require('gitclaw');
const path = require('path');

async function main() {
  const agent = await loadAgent(path.join(__dirname, 'agent.yaml'));
  
  // Example interaction
  const result = await agent.run({
    prompt: "Example input based on first skill"
  });
  
  console.log(result);
}

main().catch(console.error);
```

### Step 8: Write demo.js
Create interactive demo script showcasing all skills

### Step 9: Write README.md
Include:
- Project overview
- Problem statement
- Features (map to skills)
- Setup instructions
- Demo steps
- Why it's impactful

### Step 10: Generate tools/tool-definitions.yaml (if needed)
Only if agent requires custom tools

## Output
Complete project with all files generated and ready to use

## File Generation Order
1. Directory structure
2. agent.yaml (validates first)
3. SOUL.md and RULES.md
4. All SKILL.md files
5. package.json
6. index.js
7. demo.js
8. README.md
9. tool-definitions.yaml (if needed)

## Validation Checkpoints
- ✅ agent.yaml validates against spec
- ✅ All skill folders match agent.yaml skills list
- ✅ package.json has all dependencies
- ✅ Code has no syntax errors
- ✅ README has complete setup instructions

## Error Handling
- If skill name conflicts with reserved words: Prefix with agent role
- If too many dependencies: Suggest minimalist alternatives
- If complex tool definitions: Simplify or use built-in tools
- If unclear structure: Default to standard GitAgent layout

## Example Output Structure

For "Documentation Quality Assistant":

```
doc-quality-assistant/
├── agent.yaml              # Configured for doc analysis
├── SOUL.md                 # Technical writer persona
├── RULES.md                # Documentation best practices
├── skills/
│   ├── analyze-docs/
│   │   └── SKILL.md       # Quality evaluation logic
│   ├── generate-examples/
│   │   └── SKILL.md       # Code example generation
│   └── structure-content/
│       └── SKILL.md       # Content reorganization
├── package.json            # markdown-it, js-yaml deps
├── index.js                # gitclaw runner
├── demo.js                 # Shows all 3 skills
└── README.md               # Complete setup guide
```

## Success Criteria
- All files present and correctly named
- Code runs without errors
- Skills are properly structured
- README enables immediate usage
- Project follows GitAgent spec exactly
