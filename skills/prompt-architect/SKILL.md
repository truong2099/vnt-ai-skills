---
name: prompt-architect
description: Structured methodology for authoring deterministic AI agent skills and system prompts with crisp trigger conditions, step-by-step workflows, failure guardrails, and verifiable outputs.
version: 1.0.0
tags: [ai-skills, prompt-engineering, llm, agents]
---

# Prompt & Skill Architect

## When to Use

Activate this skill when turning a recurring coding workflow, QA routine, or domain standard into a reusable `SKILL.md` or system prompt for AI coding agents.

## Workflow

1. **Define Crisp Activation Boundaries**
   - Write a `description` in YAML frontmatter that clearly states **when** to trigger the skill and **when not** to trigger it to avoid false activations.

2. **Structure Instructions Around Decisions, Not Fluff**
   - Replace vague adjectives ("write clean code", "make it pretty") with concrete, checkable rules (exact breakpoints, contrast thresholds, error handling contracts, naming conventions).
   - Keep procedures ordered chronologically: Inspect → Plan → Implement → Verify.

3. **Encode Guardrails & Failure Recovery**
   - Document known pitfalls explicitly (for example: cache busting, sync-before-edit on shared servers, read-only probing before writes).
   - Specify what the agent must do when blocked instead of guessing or fabricating results.

4. **End with an Objective Verification Checklist**
   - Every skill must conclude with concrete pass/fail checks that can be executed by CLI tools or a real browser.

## Verification Checklist

- [ ] YAML frontmatter includes `name`, `description`, `version`, and `tags`.
- [ ] Folder slug matches `name` in lowercase kebab-case.
- [ ] Every instruction is actionable and testable without subjective interpretation.
- [ ] `node cli/validate-skills.mjs` passes with zero errors.
