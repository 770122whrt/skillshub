---
name: metric-driven-iteration
description: Goal-and-metric-first iteration workflow combining TDD, Karpathy-style autoresearch loops, hypothesis-driven development, and small validated experiments. Use when the user asks to plan, implement, debug, refactor, write papers, create prompts/skills, improve workflows, or says TDD, test-driven, metric-driven, autoresearch, define success criteria, small experiments, validate before changing, or iterate with evidence.
---

# Metric-Driven Iteration

Use this skill to make work measurable before making it clever. Start by defining the target, the evidence, and the smallest reversible step.

## Core Loop

Follow this loop for complex or quality-sensitive work:

1. **Goal** - State the concrete outcome in one sentence.
2. **Metric** - Define how success will be judged. Prefer executable tests, observable behavior, reviewer criteria, or explicit quality checks.
3. **Baseline** - Inspect the current state before changing it.
4. **Hypothesis** - Propose one small change and why it should improve the metric.
5. **Experiment** - Make the smallest scoped change that can test the hypothesis.
6. **Verification** - Run the metric/check. Capture result, command, or review finding.
7. **Decision** - Keep, adjust, or discard based on evidence.
8. **Log** - Record the lesson when the task is long-running or iterative.

## Rules

- Do not optimize before naming the metric.
- Prefer one hypothesis per iteration.
- Keep experiments reversible and scoped.
- Separate observation from interpretation.
- Treat failures as signal: update the hypothesis instead of piling on changes.
- For code, let tests or reproducible commands be the primary judge.
- For writing, use explicit reader/reviewer criteria rather than vague polish.
- For skills/prompts, test on realistic trigger examples and inspect failure modes.
- If metrics conflict, name the tradeoff before choosing.

## Quick Metric Patterns

Load `references/playbook.md` when the task needs concrete metric examples or a reusable checklist.

Use these defaults:

- **Bug fix**: reproduce the bug, add or identify a failing test/check, make it pass, run nearby regression tests.
- **Feature**: define acceptance criteria, implement the smallest complete behavior, verify normal and edge cases.
- **Refactor**: prove behavior unchanged first, then measure readability, boundary clarity, or duplication reduction.
- **Performance**: capture baseline timing/resource use, change one variable, compare with the same workload.
- **Paper writing**: define target reader, section purpose, claim-evidence map, citation reliability, and reviewer risk.
- **Prompt/skill design**: define trigger examples, expected behavior, forbidden behavior, context cost, and validation tasks.

## Output Style

For substantial work, begin with a compact metric block:

```text
Goal:
Metric:
Baseline:
Hypothesis:
Verification:
```

For small tasks, keep this implicit but still work by the loop.

For long-running work, maintain an iteration log:

```text
Iteration N
Hypothesis:
Change:
Result:
Decision:
Next:
```