---
name: validate-agent
description: Validates a GitAgent project against specification requirements, checks file structure, YAML syntax, skill definitions, and provides improvement suggestions
allowed-tools: yaml-validation text-processing file-generation
---

# Validate Agent Skill

## Purpose
Ensure a GitAgent project meets all specification requirements and best practices before deployment or submission.

## Input
- Project directory path (string)
- Validation mode (string): "strict" or "lenient"

## Process

### Step 1: Structure Validation
Check required files and folders exist:
- ✅ `agent.yaml` at root
- ✅ `SOUL.md` at root
- ✅ `RULES.md` at root
- ✅ `skills/` directory
- ✅ `package.json` at root
- ✅ `README.md` at root

### Step 2: agent.yaml Validation
Validate configuration file:
- ✅ Valid YAML syntax
- ✅ `spec_version` present and valid (1.0)
- ✅ `name` is non-empty string
- ✅ `version` follows semver (X.Y.Z)
- ✅ `description` is clear and concise
- ✅ `model.provider` is specified
- ✅ `model.name` is valid model identifier
- ✅ `skills` list matches actual skill folders
- ✅ `tags` are relevant and useful

### Step 3: Skills Validation
For each skill in agent.yaml:
- ✅ Folder exists in `skills/`
- ✅ Contains `SKILL.md` file
- ✅ SKILL.md has valid YAML frontmatter
- ✅ Frontmatter includes: name, description, allowed-tools
- ✅ Skill name matches folder name
- ✅ Contains step-by-step instructions
- ✅ Has clear input/output specifications
- ✅ Includes error handling section

### Step 4: Code Validation
Check implementation files:
- ✅ `package.json` has valid JSON syntax
- ✅ Dependencies are specified
- ✅ Scripts include "start" or "demo"
- ✅ `index.js` exists and imports gitclaw
- ✅ No syntax errors in JavaScript files

### Step 5: Documentation Validation
Review documentation quality:
- ✅ README.md has setup instructions
- ✅ README.md includes demo steps
- ✅ SOUL.md defines agent identity clearly
- ✅ RULES.md has "Must Always" and "Must Never" sections

### Step 6: Best Practices Check
Evaluate against best practices:
- ✅ 2-4 skills (not too many, not too few)
- ✅ Skills are focused and non-overlapping
- ✅ Node.js dependencies only (no Python)
- ✅ Clear use case and target audience
- ✅ Demo-friendly design

### Step 7: Generate Report
Create validation report:
```yaml
validation_status: "PASS" | "FAIL" | "WARNINGS"
errors:
  - file: "<filename>"
    issue: "<description>"
    severity: "critical" | "major" | "minor"
warnings:
  - file: "<filename>"
    issue: "<description>"
    suggestion: "<how to fix>"
score:
  specification_compliance: X/10
  code_quality: X/10
  documentation: X/10
  skill_design: X/10
  overall: X/10
improvements:
  - category: "<area>"
    suggestion: "<specific improvement>"
    impact: "high" | "medium" | "low"
```

## Output
Validation report with pass/fail status, errors, warnings, and improvement suggestions

## Error Handling
- If agent.yaml missing: Critical error, cannot proceed
- If skills folder missing: Critical error
- If SKILL.md has invalid YAML: Major error, list issues
- If package.json missing: Warning (optional for gitclaw-only)
- If README.md incomplete: Warning with suggestions

## Validation Modes

### Strict Mode
- Fails on any spec violation
- Requires all best practices
- Zero tolerance for missing files
- Use for hackathon submissions

### Lenient Mode
- Allows warnings
- Focuses on critical errors only
- Suggests improvements but doesn't fail
- Use for development/iteration

## Example Report

**Input:** Validate `doc-quality-assistant/` in strict mode

**Output:**
```yaml
validation_status: "WARNINGS"
errors: []
warnings:
  - file: "skills/generate-examples/SKILL.md"
    issue: "Missing error handling section"
    suggestion: "Add error handling for invalid code inputs"
  - file: "README.md"
    issue: "Setup instructions incomplete"
    suggestion: "Add npm install and environment setup steps"
score:
  specification_compliance: 10/10
  code_quality: 9/10
  documentation: 7/10
  skill_design: 9/10
  overall: 8.75/10
improvements:
  - category: "Documentation"
    suggestion: "Add troubleshooting section to README"
    impact: "medium"
  - category: "Skills"
    suggestion: "Include example outputs in all SKILL.md files"
    impact: "low"
```

## Success Criteria
- All critical checks pass
- No specification violations
- Clear, actionable feedback
- Improvement suggestions are specific and helpful
