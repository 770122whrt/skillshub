---
name: paper-review-cross-validation
description: Review academic papers, thesis drafts, research manuscripts, LaTeX/PDF/Markdown sections, or reviewer responses with a metric-driven cross-validation workflow. Use when asked to review or audit a paper, evaluate a thesis, simulate reviewers, check claim-evidence alignment, audit experiments, verify citations, assess novelty, improve academic writing, or produce prioritized revision plans for graduation theses, ML/AI submissions, systems papers, or research reports.
---

# Paper Review Cross Validation

Use this skill to review a paper as a structured peer-review process, not as generic polishing. Start from explicit success criteria, inspect the current draft, cross-check claims against evidence, simulate skeptical reviewers, and return a prioritized revision plan.

## Core Review Loop

Begin substantial reviews with this block:

```text
Goal:
Target reader/venue:
Metric:
Baseline:
Primary risk:
Verification plan:
```

Default metric:

```text
The draft is acceptable when its main contribution is clear, each central claim has adequate evidence, experiments or arguments are technically sound, citations are reliable, writing is understandable to the target reader, and remaining risks are explicitly prioritized.
```

## Workflow

1. **Classify the paper**
   - Identify type: graduation thesis, ML/AI conference paper, systems paper, journal article, survey, proposal, rebuttal, or section draft.
   - Identify target venue or reader when available.
   - If no venue is known, use a general academic-review rubric and state the assumption.

2. **Extract the paper skeleton**
   - State the one-sentence contribution.
   - List the main claims.
   - Map sections, figures, tables, and appendix items to those claims.
   - Note missing or unclear components before judging quality.

3. **Build a claim-evidence matrix**
   - For every central claim, record the supporting evidence, evidence type, evidence strength, and reviewer risk.
   - Mark unsupported or overclaimed statements as high priority.

4. **Cross-validate high-risk judgments**
   - Run at least two independent passes for full-paper reviews:
     - **Pass A: narrative-first** checks contribution, story, and reader value.
     - **Pass B: evidence-first** checks whether claims are supported by methods, experiments, proofs, or citations.
     - **Pass C: skeptical reviewer** challenges novelty, validity, and scope when the paper is complete enough.
   - Create a disagreement table for any high-risk judgment:

```text
| Issue | Pass A view | Pass B view | Pass C view | Evidence | Confidence | Arbitration |
|---|---|---|---|---|---|---|
```

   - Arbitrate by evidence quality, not by which pass sounds more persuasive.
   - Mark confidence as High, Medium, or Low. Low-confidence judgments must say what evidence would settle them.

5. **Audit technical validity**
   - For empirical work, check baselines, datasets, metrics, ablations, seeds, error bars, hyperparameters, compute details, and reproducibility.
   - For theoretical work, check definitions, assumptions, theorem statements, proof gaps, edge cases, and whether claims exceed assumptions.
   - For survey or thesis work, check coverage, taxonomy quality, source reliability, synthesis depth, and chapter coherence.

6. **Audit citations and related work**
   - Do not invent citations or BibTeX entries.
   - Flag unverifiable or claim-mismatched citations as `CITATION NEEDS VERIFICATION`.
   - Look for missing foundational, recent, or directly competing work when web/API access is available or the user provides a bibliography.
   - Use the citation mode decision tree:
     - **Supplied bibliography only**: verify citation-claim alignment against the provided bibliography; mark external gaps as "not checked externally".
     - **Web/API access allowed**: search authoritative sources and report which sources were checked.
     - **Draft-only/no external access**: do not assert that citations exist; use "plausible but not verified" or `CITATION NEEDS VERIFICATION`.

7. **Review writing and narrative**
   - Check whether the abstract and introduction answer What, Why, So what.
   - Check paragraph-level logic, terminology consistency, figure/table readability, and whether the paper front-loads the contribution.
   - Separate logic problems from language polish.

8. **Simulate reviewers**
   - Produce at least three reviewer perspectives when the full paper is available: supportive reviewer, skeptical reviewer, and method/domain expert.
   - For thesis work, simulate advisor, committee member, and external examiner instead.

9. **Prioritize revisions**
   - Use P0/P1/P2/P3:
     - P0: threatens validity, originality, ethics, reproducibility, or thesis acceptance.
     - P1: likely affects reviewer score or defense outcome.
     - P2: improves clarity, evidence presentation, or reader confidence.
     - P3: style, formatting, wording, and small polish.

## Review Modes

Use the mode that matches the user's request:

- **Graduation thesis mode**: chapter completeness, literature review depth, method clarity, experiment credibility, defense risk, formatting requirements.
- **Conference submission mode**: novelty, significance, technical soundness, clarity, reviewer objections, venue fit.
- **Advisor pre-review mode**: structure, missing experiments, weak argumentation, next revision actions.
- **Citation audit mode**: citation existence, citation-claim alignment, missing related work, bibliography quality.
- **Language and humanization mode**: clarity, academic tone, AI-like phrasing, excessive hedging, vague transitions.
- **Rebuttal mode**: reviewer concern decomposition, evidence-backed responses, tone, concession strategy.

## Output Requirements

For full-paper reviews, include:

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
Top risks:
Claim-evidence matrix:
Cross-validation disagreements:
Reviewer simulation:
Prioritized revision plan:
Citation/reproducibility warnings:
Next verification step:
```

Use `references/review-rubric.md` for scoring criteria and `references/output-templates.md` for report formats. Load only the relevant template for the current review mode.

## Rules

- Separate observation from interpretation.
- Do not polish before checking whether the argument is valid.
- Do not claim citations are correct unless they have been checked against a source or supplied bibliography.
- Prefer specific revision actions over vague advice.
- When evidence is missing, say what evidence would resolve the issue.
- When the paper is incomplete, review what exists and explicitly list what cannot yet be judged.
