---
id: common/engineering/ai-coding-evidence
name: common/engineering/ai-coding-evidence
kind: reference
domain: common
topics: [AI coding agents, developer surveys, code smells, evidence]
priority: medium
status: stable
canonical: false
updated: 2026-12-27
---

# Evidence on AI Coding Mistakes

## When to use

Use to trace the evidence behind [AI coding guardrails](ai-coding-guardrails.md). The survey ranks broad frustrations among its respondents. The studies measure narrower outcomes in specific datasets, and the community threads illustrate concrete failure modes.

## Survey findings

- In Stack Overflow's 2025 survey, the two leading frustrations among the 31,476 people who answered the multiple-choice question were almost-correct AI solutions (66%) and extra time debugging AI-generated code (45%). [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/ai#ai-tool-frustrations)
- In the 2026 survey, 76.5% of respondents to the validation question said they run AI-generated answers locally and 63.9% compare them with the codebase. This was a separate question about verification habits. [Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/ai/data#next-steps-after-receiving-an-ai-prompt-response)

## Patterns and evidence

| Pattern | What the sources describe |
| --- | --- |
| Scope creep, extra layers, and speculative branches | Developers describe oversized diffs, unsupported cases, and changes to unrelated files. Anthropic documents extra files and unnecessary abstractions for specific model versions. [Address-validation example](https://www.reddit.com/r/antiai/comments/1wtjlx0/i_straight_up_think_were_being_lied_to_about_ai/) · [Unrelated-file changes](https://www.reddit.com/r/ClaudeAI/comments/1yu1u6j/claude_burned_through_my_entire_session_while/) · [Anthropic prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#overeagerness) |
| Readability problems and repository clutter | A public MR discussion describes comments tied to a transient design document and tests that merely check an assignment. A mining study found examples of unused and undefined variables. A larger preprint found that code smells accounted for 89.1% of the issues its static analysis detected in its dataset of AI-authored commits. That percentage describes detected issues within the sample. [Developer discussion](https://www.reddit.com/r/cscareerquestions/comments/1w6sz0g/rant_how_do_you_deal_with_ai_slop_from_more/) · [MSR mining study](https://michael-jiahao-zhang.github.io/assets/pdf/MSR_Mining_Challenge_24.pdf) · [Technical-debt preprint](https://arxiv.org/abs/2603.28592) |
| Fabricated dependencies and plausible but wrong calls | A USENIX Security study generated 576,000 Python and JavaScript samples using 16 models and found hallucinated package names in its benchmark. Check the actual package and its resolved API. [USENIX Security 2025](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen) |
| Tests that pass without protecting the behavior | Developers report agents changing expectations after a failure. A preprint found mock additions in 36% of agent-authored test commits versus 26% of other test commits in its sample. The study also reported a smaller gap in its repository-level comparisons. Whether a particular mock hides a defect depends on the boundary and assertion. [Test-expectation discussion](https://www.reddit.com/r/ClaudeCode/comments/1vm1ebo/tests_dont_stay_a_source_of_truth/) · [Mocking preprint](https://arxiv.org/abs/2602.00409) |

For general implementation practices behind the scope rules, see Google's guidance on change size, complexity, tests, and comments. [Small changes](https://google.github.io/eng-practices/review/developer/small-cls.html) · [Code review guidance](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
