---
id: common/engineering/ai-coding-guardrails
name: common/engineering/ai-coding-guardrails
kind: reference
domain: common
topics: [AI coding agents, change scope, code quality, verification]
priority: high
status: stable
canonical: true
updated: 2026-12-27
---

# AI Coding Guardrails

## When to use

Use before editing application code, tests, configuration, or dependencies with a coding agent, and again before handing over the patch.

## Rules

### Mandatory

- Anchor the change to the requested behavior and applicable project instructions. Preserve existing behavior and contracts outside the requested change, including supported stored data and failure responses.
- Confirm unfamiliar dependencies and APIs against the project's resolved versions and actual exports before using them. Keep validation, error propagation, and tests faithful to the intended behavior.
- Report the checks that ran and their outcomes. Identify any material behavior that remains unverified.

### Default

- Read the affected entry point, nearby implementation, and relevant tests. Find the existing owner of the behavior before adding code.
- Prefer the smallest coherent change that solves the task through the normal entry point. Follow existing layers, names, tools, and conventions.
- Review every file and hunk you added. Keep changes needed for the task, including necessary regression coverage, and remove disposable artifacts you created.

## Read by decision

| If the patch introduces or changes… | Read |
| --- | --- |
| Helpers, layers, duplicate logic, flags, comments, formatting, or files | [Scope and code clutter](ai-coding-scope-and-clutter.md) |
| Dependencies, framework APIs, fallbacks, mocks, or test assertions | [API and test shortcuts](ai-coding-api-and-test-shortcuts.md) |
| The basis for these rules | [Evidence on AI coding mistakes](ai-coding-evidence.md) |
