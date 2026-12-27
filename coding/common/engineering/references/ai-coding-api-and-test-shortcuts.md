---
id: common/engineering/ai-coding-api-and-test-shortcuts
name: common/engineering/ai-coding-api-and-test-shortcuts
kind: reference
domain: common
topics: [AI coding agents, invented APIs, dependencies, failure handling, tests]
priority: high
status: stable
canonical: true
updated: 2026-12-27
---

# API and Test Shortcuts

## When to use

Use when the patch introduces an API call, dependency, fallback, relaxed type check, or test change. Start with [AI coding guardrails](ai-coding-guardrails.md).

## Rules

### Mandatory

- Verify an unfamiliar package, import path, option, or method against the installed versions and types, version-matched official documentation, or package metadata. For a new dependency, confirm its identity and source and use the project's package manager for manifest and lockfile updates.
- Preserve the meaning of failures and existing runtime checks at trust boundaries. Keep a valid empty result distinct from a failed operation. Avoid broad catches, fallback success values, and assertions or suppressions that hide an unresolved mismatch.
- Preserve the strength of existing assertions and checks for supported behavior. Change an expectation only when the intended contract changes or the previous expectation was demonstrably wrong. Keep required checks enabled and report baseline failures separately.

### Default

- Reuse installed capabilities and existing adapters. Add a dependency only when it serves a concrete requirement and its tradeoff is justified by the patch.
- Test observable behavior through the normal entry point at the smallest level that exercises the risk. Stub external boundaries when useful and keep the code and integration under test real enough to catch the targeted regression.
- When adding a regression test, show that it catches the original failure when practical. Prefer a failing baseline or temporarily reverting only the fix in an isolated setup. Cover a nearby valid case when it helps distinguish the fix from a hard-coded answer.

### Heuristic

- Before adding a fallback, identify which failure it handles and which caller can safely accept the fallback result. For writes, identify whether a retry can repeat an effect or hide an uncertain outcome. [Retries and idempotency](retries-and-idempotency.md)
- If a test can pass with the implementation removed, reversed, or returning a constant, inspect whether the expected result simply echoes the fixture or mock. Keep call assertions for genuine side-effect contracts, including cases where one call or zero calls is itself the requirement.

## Stack examples

| Task | Common shortcut | Meaningful check or implementation |
| --- | --- | --- |
| Use a React Query option unfamiliar to the agent | Copy an option from a different major release or cast the object to `any` | Check the resolved TanStack Query version and installed types. Use the existing query options and let TypeScript check the supported shape. |
| Correct a NestJS endpoint that reads from Prisma | Return an empty list for every database exception, or mock the service and claim Prisma behavior was tested | Preserve the existing error mapping. Assert a successful empty result separately from a storage failure, using the test layer that exercises the affected boundary. [Backend test layers](../../../backend/testing/references/test-layer-patterns.md) |
| Fix a React save flow | Mock the hook under test, assert the mock result, and loosen the old expectation when it fails | Drive the UI using Testing Library. With the project's MSW setup, assert the user-visible outcome for the response that triggered the regression. [Testing Library guiding principles](https://testing-library.com/docs/guiding-principles/) |

Use [contracts and validation](contracts-and-validation.md) for runtime boundaries and [verification and change safety](verification-and-change-safety.md) for evidence and reporting.
