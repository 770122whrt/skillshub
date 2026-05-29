# Metric-Driven Iteration Playbook

This reference turns TDD and autoresearch into reusable checklists. Load only the section relevant to the current task.

## Table Of Contents

- Coding metrics
- Debugging metrics
- Refactoring metrics
- Frontend metrics
- Paper-writing metrics
- Prompt and skill metrics
- Research experiment metrics
- Iteration log template

## Coding Metrics

Use for feature work, bug fixes, and API changes.

Start with:

```text
Goal: What behavior should exist after the change?
Acceptance criteria: What examples must pass?
Regression guard: What should not change?
Verification command: What command proves it?
```

Good metrics:

- A failing test becomes passing.
- Existing test suite still passes.
- Public API behaves as documented.
- Error messages are actionable.
- Edge cases are covered: empty input, invalid input, boundary values, permissions, concurrency, persistence.

Keep/discard rule:

- Keep if the target check passes without unexplained regressions.
- Adjust if the check fails for a clear, narrow reason.
- Discard if the change improves one path by breaking a contract or expanding scope without evidence.

## Debugging Metrics

Use systematic debugging before editing.

1. Reproduce the failure.
2. Capture exact symptom: command, stack trace, UI state, input, output.
3. State the suspected cause as a testable hypothesis.
4. Add instrumentation or inspect the narrowest code path.
5. Change one thing.
6. Re-run the same reproduction.

Avoid:

- Multiple speculative fixes in one iteration.
- Explaining the bug before proving where it occurs.
- Treating a changed error message as success unless the original failure is resolved.

## Refactoring Metrics

Refactors need behavior-preservation metrics.

Before changing:

- Identify existing tests or create a characterization check.
- Name the design metric: smaller file, clearer boundary, less duplication, simpler dependency, more local reasoning.
- Decide what will not be changed: behavior, public API, storage schema, UI output.

Verification:

- Existing tests pass.
- Diff is mostly movement/simplification, not feature creep.
- Callers remain stable or migrations are explicit.
- The new boundary can be explained without reading internals.

## Frontend Metrics

Use for UI, visual design, and interaction changes.

Metrics:

- The primary workflow is visible and usable at target viewports.
- Text fits containers without overlap.
- Controls have stable dimensions and predictable states.
- Accessibility basics hold: labels, contrast, focus states, keyboard path where relevant.
- Visual direction is coherent and domain-appropriate.
- Screenshots or browser checks confirm nonblank rendering and no obvious layout breakage.

Verification examples:

- Run dev server.
- Capture desktop and mobile screenshots.
- Check console errors.
- Exercise key interaction manually or with browser automation.

## Paper-Writing Metrics

Use for theses, papers, literature reviews, and rebuttals.

Goal examples:

- Make the related work section distinguish our contribution clearly.
- Reduce reviewer risk around experiment validity.
- Improve paragraph-level logic without changing claims.
- Make Chinese thesis prose less AI-like while preserving technical content.

Metrics:

- Claim-evidence map: every important claim has evidence, citation, or qualification.
- Reader path: each paragraph has one role and follows from the previous one.
- Citation integrity: no invented references, no mismatched claims, no stale venue/year when verifiable.
- Terminology consistency: method names, datasets, metrics, and abbreviations are stable.
- Reviewer risk: missing baseline, missing ablation, unsupported conclusion, unclear novelty, weak limitation discussion.
- Style: natural academic prose, no inflated AI diction, no unnecessary restructuring.

Keep/discard rule:

- Keep edits that improve clarity or evidence alignment without changing meaning.
- Adjust edits that sound better but weaken precision.
- Discard edits that add unsupported claims, citations, numbers, or novelty.

## Prompt And Skill Metrics

Use for prompt engineering, skill creation, and workflow design.

Define:

```text
Trigger examples: What user requests should activate this?
Non-trigger examples: What should not activate this?
Expected behavior: What should the agent do first, next, and never?
Context cost: What must be in SKILL.md vs references?
Validation task: What realistic request proves the skill works?
```

Metrics:

- Description contains all trigger conditions because it is the always-loaded part.
- SKILL.md stays concise and procedural.
- References hold detailed templates and examples.
- The skill avoids over-triggering on unrelated tasks.
- Validation catches encoding, frontmatter, and missing file issues.

Verification:

- Run `quick_validate.py`.
- Inspect frontmatter manually.
- Test on at least one realistic request if the skill changes behavior substantially.

## Research Experiment Metrics

Inspired by Karpathy-style autoresearch loops.

Use when exploring model changes, data pipelines, prompts, ranking systems, or any empirical optimization.

Loop:

```text
Objective metric: e.g. validation loss, accuracy, latency, cost, human rating, reviewer score.
Baseline: current value and command/environment.
Hypothesis: one reasoned change.
Run budget: time, samples, hardware, maximum retries.
Result: metric plus notes.
Decision: keep / revert / mutate.
```

Rules:

- Keep the evaluator fixed while testing a change.
- Log failed experiments; they prevent repetition.
- Prefer cheap proxy metrics first, then expensive confirmation metrics.
- Beware overfitting to a tiny validation set or subjective preference.

## Iteration Log Template

```text
Goal:
Primary metric:
Secondary constraints:
Baseline:

Iteration 1
Hypothesis:
Change:
Verification:
Result:
Decision:
Next:
```

For short tasks, compress this to one paragraph. For long tasks, keep the log in the task summary or a project doc.