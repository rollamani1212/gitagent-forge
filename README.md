# 🔨 GitAgent Forge

> **An AI agent that designs, builds, and validates production-ready GitAgents**

[![GitAgent Spec](https://img.shields.io/badge/GitAgent-v0.1.0-blue)](https://gitagent.sh)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-green)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

---

## 🎯 The Problem

Building AI agents is hard. Building **production-ready** AI agents that follow specifications, work reliably, and impress hackathon judges is even harder.

Developers waste hours:
- ❌ Learning GitAgent specification syntax
- ❌ Designing modular skill architectures
- ❌ Writing boilerplate configuration files
- ❌ Validating against standards
- ❌ Creating demo-worthy implementations

**GitAgent Forge solves this in minutes, not hours.**

---

## ✨ What is GitAgent Forge?

GitAgent Forge is a **meta-agent**: an AI agent that builds other AI agents.

It transforms vague ideas like *"I want an agent that reviews code"* into:
- ✅ Complete GitAgent project structure
- ✅ Specification-compliant `agent.yaml`
- ✅ Compelling `SOUL.md` and `RULES.md`
- ✅ Production-ready skills with detailed `SKILL.md` files
- ✅ Working Node.js code (`package.json`, `index.js`)
- ✅ Comprehensive documentation
- ✅ Validation reports with improvement suggestions

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ ([Download](https://nodejs.org))
- A Groq API key ([Get one free](https://console.groq.com/keys))

### Setup

```bash
# Clone the repository
git clone https://github.com/your-username/gitagent-forge.git
cd gitagent-forge

# Install dependencies
npm install

# Set your API key
cp .env.example .env
# Edit .env and add your GROQ_API_KEY

# Validate the agent
npm run validate

# Show agent info
npm run info

# Run the main script
npm start

# Run the interactive demo
npm run demo
```

---

## 🎬 Usage

### Option 1: Interactive Demo (Recommended)

```bash
npm run demo
```

This launches an interactive CLI that walks you through:
1. Describing your agent idea
2. AI analyzes & generates the full project
3. Complete GitAgent repo created on disk!

### Option 2: Direct Usage

```bash
npm start
```

Loads the agent, shows info, and runs an example query.

### Option 3: Programmatic Usage

```javascript
import 'dotenv/config';
import { query, loadAgent } from 'gitclaw';

// Load the agent
const agent = await loadAgent('.');
console.log('Agent:', agent.manifest.name);
console.log('Skills:', agent.skills.map(s => s.name));

// Run a query
for await (const msg of query({ prompt: 'Build me a code review agent', dir: '.' })) {
  if (msg.type === 'delta' && msg.deltaType === 'text') {
    process.stdout.write(msg.content);
  }
}
```

---

## 🎯 Skills

### 1. `analyze-requirements`
**Transform ideas into structured specifications**

Takes a vague description and produces a structured YAML design brief with agent role, skills, technical stack, and demo scenario.

### 2. `generate-structure`
**Create complete GitAgent projects**

Generates all files needed for a valid GitAgent: `agent.yaml`, `SOUL.md`, `RULES.md`, `skills/`, `package.json`, `README.md`.

### 3. `validate-agent`
**Ensure spec compliance and quality**

Validates a GitAgent project against the specification, checks file structure, YAML syntax, and provides improvement suggestions with scoring.

---

## 📊 Project Structure

```
gitagent-forge/
├── agent.yaml              # GitAgent configuration (spec 0.1.0)
├── SOUL.md                 # Agent identity and philosophy
├── RULES.md                # Operational constraints
├── .env                    # API key (not committed)
├── .env.example            # Template for .env setup
├── skills/
│   ├── analyze-requirements/
│   │   └── SKILL.md       # Requirement analysis logic
│   ├── generate-structure/
│   │   └── SKILL.md       # Project generation logic
│   └── validate-agent/
│       └── SKILL.md       # Validation logic
├── tools/
│   ├── text-processing.yaml
│   ├── file-generation.yaml
│   └── yaml-validation.yaml
├── package.json            # Dependencies and scripts
├── index.js                # Main entry point
├── demo.js                 # Interactive demo
└── README.md               # This file
```

---

## 🛠️ Technical Details

### Dependencies
- **gitclaw**: GitAgent runtime (brings AI to life)
- **dotenv**: Loads API key from `.env` file
- **js-yaml**: YAML parsing and generation
- **chalk**: Terminal styling for better UX

### Model
- **Primary**: Groq Llama 4 Scout 17B (fast, generous free tier)
- **Fallback**: Groq Llama 3.3 70B Versatile

### Supported AI Providers
| Provider | Env Variable | Get API Key |
|----------|-------------|-------------|
| **Groq** (recommended) | `GROQ_API_KEY` | [console.groq.com/keys](https://console.groq.com/keys) |
| Google Gemini | `GEMINI_API_KEY` | [aistudio.google.com](https://aistudio.google.com/apikey) |
| OpenAI | `OPENAI_API_KEY` | [platform.openai.com](https://platform.openai.com/api-keys) |

### GitAgent Spec Compliance
- ✅ Spec version 0.1.0
- ✅ All required fields in agent.yaml
- ✅ Proper skill structure with YAML frontmatter
- ✅ Tool definitions with input schemas
- ✅ Runtime configuration

---

## 🏆 Hackathon-Ready

| Criterion | How GitAgent Forge Excels |
|-----------|---------------------------|
| **Innovation** | First meta-agent for GitAgent ecosystem |
| **Technical Execution** | Spec-compliant, validated, tested |
| **Real-world Impact** | Saves hours for every agent developer |
| **Code Quality** | Modular, documented, follows best practices |
| **Demo Quality** | Interactive CLI, generates real projects |

---

## 🎥 Demo Flow (2 Minutes)

1. **[0:00-0:20]** Show `npm run validate` → all checks pass ✓
2. **[0:20-0:40]** Show `npm run info` → display agent details
3. **[0:40-1:30]** Run `npm run demo` → build an agent live
4. **[1:30-2:00]** Show the generated files on disk

---

## 📄 License

MIT License

---

<div align="center">

**Built with ❤️ for the GitAgent Hackathon**

</div>
