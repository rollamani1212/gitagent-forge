---
name: analyze-requirements
description: Analyzes user requirements and creates a structured agent design brief with role definition, skill breakdown, and technical constraints
allowed-tools: text-processing yaml-validation
---

# Analyze Requirements Skill

## Purpose
Transform vague user ideas into structured, actionable agent specifications ready for implementation.

## Input
- User description (text): What the agent should do
- Target use case (optional): Hackathon category, domain, etc.
- Technical constraints (optional): Node.js only, specific APIs, etc.

## Process

### Step 1: Extract Core Role
- Identify the primary function the agent performs
- Define the domain expertise required
- Determine the end-user and their needs
- Example: "Code reviewer" → Domain: Software Engineering, User: Developers

### Step 2: Identify Required Skills
- Break down the role into 2-4 distinct capabilities
- Ensure each skill is:
  - **Focused**: Does one thing well
  - **Testable**: Can be demoed independently
  - **Composable**: Works with other skills
- Validate skills don't overlap

### Step 3: Define Technical Constraints
- List allowed tools (Node.js compatible only)
- Identify required npm packages
- Note any API integrations
- Flag potential blockers (e.g., Python dependencies)

### Step 4: Create Agent Brief
Output structured specification:
```yaml
agent_role: "<Clear role definition>"
target_users: "<Who will use this>"
problem_solved: "<What pain point this addresses>"
skills:
  - name: "<skill-1-name>"
    purpose: "<What it does>"
    inputs: ["<input types>"]
    outputs: ["<output types>"]
  - name: "<skill-2-name>"
    purpose: "<What it does>"
    inputs: ["<input types>"]
    outputs: ["<output types>"]
technical_stack:
  runtime: "Node.js"
  dependencies: ["<npm packages>"]
  apis: ["<external services if any>"]
demo_scenario: "<2-minute demo flow>"
wow_factor: "<What makes this agent special>"
```

## Output
Structured agent design brief (YAML format)

## Error Handling
- If requirements are too vague: Ask clarifying questions
- If requirements need Python: Suggest Node.js alternatives
- If too many skills: Recommend focusing on 2-4 core capabilities
- If no clear use case: Help user identify the problem to solve

## Example

**Input:**
```
I want an agent that helps developers write better documentation
```

**Output:**
```yaml
agent_role: "Documentation Quality Assistant"
target_users: "Software developers and technical writers"
problem_solved: "Poor documentation that lacks clarity, examples, and structure"
skills:
  - name: "analyze-docs"
    purpose: "Evaluate existing documentation for completeness and clarity"
    inputs: ["markdown files", "code files"]
    outputs: ["quality report", "improvement suggestions"]
  - name: "generate-examples"
    purpose: "Create practical code examples for documented APIs"
    inputs: ["function signatures", "API specs"]
    outputs: ["working code examples", "usage scenarios"]
  - name: "structure-content"
    purpose: "Reorganize documentation with proper headings and flow"
    inputs: ["raw documentation text"]
    outputs: ["structured markdown", "table of contents"]
technical_stack:
  runtime: "Node.js"
  dependencies: ["markdown-it", "js-yaml"]
  apis: []
demo_scenario: "Show analyzing a React component's README, generating examples, restructuring content"
wow_factor: "Real-time documentation improvement with before/after comparison"
```

## Success Criteria
- Clear, actionable agent specification
- 2-4 well-defined skills
- Node.js compatible tech stack
- Demo-ready scenario
