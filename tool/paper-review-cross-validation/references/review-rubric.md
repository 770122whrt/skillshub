# Paper Review Rubric

Use this rubric when the user asks for a scored review, a reviewer-style report, or a cross-validated thesis/paper audit. Score each dimension from 1 to 5 and cite evidence from the draft.

## Scoring Scale

- 5: Strong. Clear evidence, low reviewer risk.
- 4: Good. Minor gaps or presentation issues.
- 3: Mixed. Acceptable core, but meaningful weaknesses.
- 2: Weak. Serious gaps likely to affect acceptance or defense.
- 1: Critical. The claim, method, or structure does not currently hold.
- N/A: Not applicable to this paper type.

## Dimensions

| Dimension | What to Check | Common Failure Modes |
|---|---|---|
| Contribution clarity | One-sentence contribution, problem, novelty, reader value | Contribution hidden, multiple competing stories, generic problem framing |
| Significance | Importance to target community or thesis requirements | Incremental result without explanation of why it matters |
| Originality | Difference from closest prior work | Missing direct comparisons, novelty overstated |
| Claim-evidence alignment | Every central claim has adequate support | Unsupported claims, cherry-picked evidence, causal claims from correlation |
| Technical soundness | Correct method, assumptions, algorithms, proofs, or implementation | Undefined terms, proof gaps, invalid assumptions, leakage |
| Experimental validity | Baselines, metrics, datasets, ablations, seeds, error bars | Weak baselines, missing ablations, unclear setup, no variance reporting |
| Reproducibility | Enough detail for another researcher to repeat the work | Missing hyperparameters, compute, preprocessing, code/data availability |
| Related work | Coverage, fairness, organization, direct competitors | Paper-by-paper summaries, missing recent/foundational work, straw-manning |
| Citation reliability | Citations exist and support the cited claim | Hallucinated references, citation does not support sentence |
| Writing clarity | Abstract, intro, paragraph logic, terminology, figure/table captions | AI-like filler, vague transitions, inconsistent terms, overloaded paragraphs |
| Limitations and ethics | Honest boundaries, risks, failure cases, broader impact | Limitations absent, risks minimized, unsupported generalization |
| Venue/thesis fit | Page/format expectations, required sections, reviewer criteria | Wrong framing for venue, missing mandatory section |

## Evidence Strength Labels

- **High**: Direct experiment, proof, verified citation, replicated result, or clearly documented artifact.
- **Medium**: Plausible evidence with some missing detail or limited scope.
- **Low**: Anecdote, intuition, single example, unclear citation, or unsupported assertion.
- **Missing**: No supporting evidence found.

## Confidence Labels

- **High**: The judgment is supported by direct text, tables, figures, proofs, source code, bibliography entries, or verified external sources.
- **Medium**: The judgment is likely but depends on an interpretation or incomplete evidence.
- **Low**: The judgment is speculative, based on missing context, or requires external verification.

Low-confidence findings must include the evidence needed to confirm or refute the concern.

## Citation Audit Modes

| Mode | Allowed Claims | Required Labels |
|---|---|---|
| Supplied bibliography only | Whether the cited claim appears supported by the provided references | Verified from supplied source, citation does not support claim, not checked externally |
| Web/API access allowed | Whether citations exist, support the claim, and whether obvious related work is missing | Verified externally, missing citation, citation does not support claim |
| Draft-only/no external access | Only internal consistency and obvious missing-citation locations | Plausible but not verified, CITATION NEEDS VERIFICATION |

## Reviewer Risk Labels

- **Validity risk**: The claim may be false or under-supported.
- **Novelty risk**: Reviewers may see the work as already known.
- **Reproducibility risk**: The method cannot be independently checked.
- **Clarity risk**: Readers may misunderstand the contribution.
- **Scope risk**: The paper generalizes beyond the evidence.
- **Compliance risk**: The draft misses venue, thesis, ethics, or formatting requirements.

## Recommended Verdicts

For submissions:

- Strong accept: clear contribution, strong evidence, minor revisions only.
- Accept: solid work with manageable issues.
- Borderline accept: worthwhile but needs stronger framing or evidence.
- Borderline reject: interesting but major weaknesses dominate.
- Reject: validity, novelty, or clarity problems prevent acceptance.

For thesis drafts:

- Ready for defense.
- Ready after minor revision.
- Major revision before defense.
- Not ready; core argument or evidence must be rebuilt.
