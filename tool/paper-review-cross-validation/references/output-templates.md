# Output Templates

Use the shortest template that fits the user's request. Do not include every section when the user asks for a narrow check.

## Full Paper Review

```text
Goal:
Target reader/venue:
Metric:
Baseline:
Primary risk:
Verification plan:

One-sentence contribution:
Overall verdict:

Top strengths:
1.
2.
3.

Top risks:
1.
2.
3.

Claim-evidence matrix:
| Claim | Evidence | Strength | Risk | Revision |
|---|---|---|---|---|

Cross-validation disagreements:
| Issue | Narrative-first view | Evidence-first view | Skeptical view | Confidence | Arbitration |
|---|---|---|---|---|---|

Technical/experimental audit:

Citation and related work audit:

Writing and structure audit:

Reviewer simulation:
- Supportive reviewer:
- Skeptical reviewer:
- Method/domain expert:

Prioritized revision plan:
- P0:
- P1:
- P2:
- P3:

Next verification step:
```

## Graduation Thesis Review

```text
Thesis goal:
Metric:
Baseline:
Primary risk:
Verification plan:
Defense readiness:

Chapter-level diagnosis:
| Chapter | Purpose | Current issue | Required revision |
|---|---|---|---|

Core argument:

Literature review:

Method and experiment credibility:

Defense risk questions:
1.
2.
3.

Revision priority:
- P0:
- P1:
- P2:
- P3:
```

## Claim-Evidence Matrix Only

```text
Main contribution:
Metric:
Primary risk:

| Claim | Where stated | Evidence | Evidence strength | Problem | Fix |
|---|---|---|---|---|---|

Most dangerous overclaim:
Most underused evidence:
Evidence needed next:
```

## Reviewer Simulation

```text
Goal:
Metric:
Primary risk:

Reviewer 1: Supportive but rigorous
Score:
Strengths:
Weaknesses:
Questions:

Reviewer 2: Skeptical
Score:
Main rejection reason:
Required evidence to change mind:

Reviewer 3: Method/domain expert
Score:
Technical concerns:
Missing comparisons:

Meta-review:
Likely consensus:
Highest-leverage revision:
```

## Citation Audit

```text
Citation reliability summary:
Audit mode:
Sources checked:

| Cited claim | Citation | Status | Issue | Action |
|---|---|---|---|---|

Statuses:
- Verified from supplied source
- Verified externally
- Plausible but not verified
- CITATION NEEDS VERIFICATION
- Citation does not support claim
- Missing citation
- Not checked externally

Do not add new BibTeX entries unless fetched from a reliable source.
```

## Language and Humanization Pass

```text
Scope:
Primary style issue:

Logic issues before wording:

AI-like or weak academic phrasing:
| Original pattern | Problem | Revision principle |
|---|---|---|

Suggested rewrite:

Remaining content risks:
```
