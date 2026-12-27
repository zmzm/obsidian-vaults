---
id: common/engineering/ai-coding-scope-and-clutter
name: common/engineering/ai-coding-scope-and-clutter
kind: reference
domain: common
topics: [AI coding agents, scope, duplication, unnecessary abstraction, dead code]
priority: high
status: stable
canonical: true
updated: 2026-12-27
---

# Scope and Code Clutter

## When to use

Use when deciding what the change needs to add, refactor, or remove. Start with [AI coding guardrails](ai-coding-guardrails.md).

## Rules

### Mandatory

- Keep each changed file tied to a requirement, a dependency of the fix, or meaningful verification. Leave incidental renames, formatting churn, upgrades, and unrelated cleanup outside the patch. If a necessary refactor expands the footprint, explain its connection to the task.
- Preserve existing user changes when cleaning up. Remove only disposable artifacts and code introduced by your patch or made obsolete within its scope. Check callers and framework-discovered entry points before deleting an apparently unused export.

### Default

- Search for the existing implementation of the same responsibility before adding a helper, hook, validator, service, or configuration key. Extend the existing owner when the behavior belongs there. Keep superficially similar code separate when the underlying rules evolve independently.
- Keep a one-use operation near its caller when the code is already clear. Add an abstraction when it gives an invariant one owner, names a meaningful decision, or establishes a boundary required by the task.
- Implement the supported cases. Add configuration, feature flags, adapters, and compatibility branches only for a current requirement or a documented rollout or migration constraint.
- Remove unused imports, unreachable branches, placeholder exports, commented-out implementations, and temporary scripts introduced by the patch. Retain generated files required by the project's normal workflow.
- Write comments for non-obvious constraints, invariants, workarounds, and decisions. Omit narration of assignments, stale plan references, and notes that merely announce what changed. Update public documentation when the change affects its instructions or contracts.

### Heuristic

- For each new layer or branch, identify the concrete caller, supported input, or constraint it serves. If it only forwards arguments, mirrors state, or guards against an impossible value, simplify it. Confirm the invariant before removing a guard other callers may depend on.

## Stack examples

| Task | Common detour | Focused change |
| --- | --- | --- |
| Filter a React list for display | Mirror props into state with an effect and a custom synchronization hook | Derive the filtered list during rendering. Keep state for values the user can change independently. [React guidance](https://react.dev/learn/you-might-not-need-an-effect) |
| Fix stale data after a React Query mutation | Add a second fetch hook, query key, or local copy of the cache | Reuse the repository's existing query options and update or invalidate the affected key through its existing conventions. [Query options](../../../frontend/react-query/references/query-options.md) |
| Fix one Prisma query in a NestJS service | Add a generic repository interface and an adapter that forward the same arguments | Fix the query in the existing persistence owner. Use any repository boundary already established by the module. [NestJS services](../../../backend/coding/references/services.md) |

Use [readability and boundaries](readability-and-boundaries.md) for extraction decisions and [verification and change safety](verification-and-change-safety.md) for preserving behavior while refactoring.
