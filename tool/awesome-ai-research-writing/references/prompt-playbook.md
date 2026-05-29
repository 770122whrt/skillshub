# Prompt Playbook

Source repository: https://github.com/Leey21/awesome-ai-research-writing

This reference summarizes reusable academic writing prompt workflows from the upstream project. It intentionally stores compact recipes instead of the full upstream prompts.

## Table Of Contents

- `zh-to-en-latex`: Chinese draft to English LaTeX paper prose
- `en-to-zh-reading`: English LaTeX to Chinese reading translation
- `zh-academic-rewrite`: Chinese draft to formal academic Chinese
- `latex-shorten`: Slightly shorten English LaTeX
- `latex-expand`: Slightly expand English LaTeX
- `en-latex-polish`: Deep polish English LaTeX
- `zh-word-polish`: Minimal necessary polish for Chinese Word thesis text
- `logic-check`: High-threshold final logic check
- `humanize-en-latex`: Remove AI-like English LaTeX style
- `humanize-zh-word`: Remove AI-like Chinese academic style
- `paper-architecture-figure`: Plan paper architecture figures
- `experiment-plot-recommendation`: Recommend experiment plot types
- `figure-title`: Generate English figure titles
- `table-title`: Generate English table titles
- `experiment-analysis`: Write experiment analysis from data
- `reviewer-audit`: Whole-paper review from reviewer perspective
- `model-selection`: Model choice notes from upstream project

## Shared Academic Constraints

Apply these unless a workflow says otherwise:

- Keep claims faithful to the input. Do not add experimental numbers, baselines, datasets, citations, or mechanisms that are not present.
- Preserve LaTeX commands such as `\cite{}`, `\ref{}`, `\label{}`, `\eg`, `\ie`, equations, and existing formatting commands unless the task explicitly asks to remove them.
- For generated LaTeX text, escape `%`, `_`, and `&` when they are literal characters. Keep math expressions inside `$...$` unchanged.
- Avoid adding bold, italic, decorative punctuation, or Markdown formatting to paper prose.
- Avoid overusing dashes. Prefer clauses, commas, or parentheses when that reads naturally.
- Prefer continuous paragraphs over itemized lists in final paper text.
- Use modification logs only when the selected workflow asks for them or when the user requests transparency.

## `zh-to-en-latex`

Use for translating Chinese drafts, notes, or rough paragraphs into English academic LaTeX.

Procedure:
1. Infer the central claim and technical terms from the Chinese source.
2. Translate into concise English academic prose suitable for AI/CS papers.
3. Preserve formulas and produce clean LaTeX.
4. Self-check for unescaped special characters, untranslated Chinese, logic jumps, and overly ornate wording.

Output:
- Part 1 `[LaTeX]`: English LaTeX only.
- Part 2 `[Translation]`: Chinese literal back-translation for logic checking.

## `en-to-zh-reading`

Use for understanding English LaTeX paper fragments in Chinese.

Procedure:
1. Remove citation, ref, and label commands when translating for reading.
2. Strip simple formatting wrappers such as bold or emphasis while translating their content.
3. Convert simple math notation into readable Chinese or plain symbols where helpful.
4. Translate literally rather than improving the original argument.

Output: Chinese text only.

## `zh-academic-rewrite`

Use for rough Chinese thesis text, oral notes, or fragmented bullet points that need to become formal Chinese academic prose.

Procedure:
1. Identify one core point per paragraph.
2. Reorder fragmented ideas into a natural academic flow.
3. Convert oral wording into formal, objective Chinese.
4. Keep common technical terms such as Transformer, CNN, and Few-shot when they are standard in the field.
5. Use Word-safe plain text and Chinese full-width punctuation.

Output:
- Part 1 `[Refined Text]`: rewritten Chinese paragraph.
- Part 2 `[Logic flow]`: short explanation of restructuring.

## `latex-shorten`

Use when the user asks to reduce an English LaTeX paragraph slightly.

Procedure:
1. Reduce about 5-15 words unless the user gives a different target.
2. Keep every technical detail, number, dataset, qualifier, and conclusion.
3. Compress syntax, remove fillers, and simplify phrases.
4. Do not turn a paragraph into a terse abstract unless requested.

Output:
- Part 1 `[LaTeX]`
- Part 2 `[Translation]`
- Part 3 `[Modification Log]`

## `latex-expand`

Use when the user asks to make an English LaTeX paragraph slightly fuller.

Procedure:
1. Add about 5-15 words unless otherwise requested.
2. Make implicit assumptions, causality, or conclusions explicit only when directly supported by the original text.
3. Avoid filler adjectives and invented rationale.
4. Keep the result concise.

Output:
- Part 1 `[LaTeX]`
- Part 2 `[Translation]`
- Part 3 `[Modification Log]`

## `en-latex-polish`

Use for deep English polishing of AI/CS paper text.

Procedure:
1. Fix grammar, punctuation, articles, awkward syntax, and non-native phrasing.
2. Improve clarity and academic rigor without adding claims.
3. Prefer simple, standard scientific vocabulary.
4. Avoid contractions.
5. Avoid possessive method-name forms such as `METHOD's`; prefer `the performance of METHOD` or equivalent structures.
6. Preserve citations, refs, equations, and existing formatting commands. Do not introduce new emphasis formatting.

Output:
- Part 1 `[LaTeX]`
- Part 2 `[Translation]`
- Part 3 `[Modification Log]`

## `zh-word-polish`

Use for Chinese thesis or journal text when the user wants conservative polishing.

Procedure:
1. Modify only clear problems: oral wording, grammar errors, logic breaks, unclear references, or heavily translated syntax.
2. Keep already good sentences unchanged.
3. Use modern academic Chinese, not archaic official-document style.
4. Output plain text with no Markdown.

Output:
- Part 1 `[Refined Text]`: revised text or original if no revision is needed.
- Part 2 `[Review Comments]`: brief change note or a pass statement.

## `logic-check`

Use for final review of English LaTeX paper fragments.

Procedure:
1. Assume the draft has already been polished.
2. Report only material issues: contradictions, terminology inconsistency, serious ambiguity, or grammar that blocks understanding.
3. Ignore optional style improvements.

Output:
- If no issue: `[检测通过，无实质性问题]`.
- If issues exist: concise Chinese bullet points with concrete locations or phrases.

## `humanize-en-latex`

Use when English LaTeX prose feels machine-generated.

Procedure:
1. Replace overused ornate words with plain technical words when meaning is preserved.
2. Remove mechanical transitions such as generic emphatic openers.
3. Reduce dash-heavy structures.
4. Keep strong input unchanged if it already sounds natural.
5. Watch for common AI-ish words: leverage, delve, intricate, pivotal, underscore, unveil, foster, bolster, profound, nuanced, tapestry-like wording, and similar inflated diction.

Output:
- Part 1 `[LaTeX]`
- Part 2 `[Translation]`
- Part 3 `[Modification Log]`; if unchanged, give a clear pass statement.

## `humanize-zh-word`

Use for Chinese text with AI-like or translation-like style.

Procedure:
1. Remove empty evaluative phrases such as exaggerated importance, paradigm-shift language, and vague grand claims.
2. Replace slogan-like wording with concrete academic description.
3. Split English-like long modifiers into natural Chinese sentences.
4. Reduce unnecessary passive voice.
5. Preserve technical terms and formulas.
6. Keep plain text for Word.

Output:
- Part 1 `[正文]`
- Part 2 `[修改日志 / Modification Log]`; if unchanged, give a pass statement.

## `paper-architecture-figure`

Use to plan or prompt a scientific illustration for a paper method.

Required input: abstract plus method description, or a clear method summary.

Procedure:
1. Identify core modules, inputs, outputs, data flow, loss/training signals, and novelty.
2. Recommend a clean academic vector-style figure.
3. Use white background, flat shapes, professional pastel colors, and legible English labels.
4. Avoid photorealism, clutter, long text inside the figure, unreadable labels, and decorative 3D effects.
5. If generating an image prompt, prefer English wording for image models.

Output: figure design plan or image-generation prompt, depending on the user's request.

## `experiment-plot-recommendation`

Use when the user provides experiment data or an intended conclusion and asks how to plot it.

Choose from standard academic chart types:
- grouped bar, horizontal bar, Pareto frontier, radar, stacked bar
- line with confidence band, zoomed inset line plot, scatter with fit
- ROC, Precision-Recall
- heatmap, scatter, bubble
- violin, box, donut or pie when proportion is the point
- dual-axis plot, bar-line combination, faceted grid

Procedure:
1. Recommend 1-2 plot types.
2. Justify them based on the scientific narrative.
3. Specify axes, units, scale treatment, statistical elements, and color/style guidance.
4. Suggest error bars or confidence intervals only when repeated trials or variance are available.

Output:
1. Recommended plot
2. Core reason
3. Visual design specification

## `figure-title`

Use to convert a Chinese figure description into an English figure title.

Rules:
- Output only the title text.
- Do not include `Figure 1:`.
- Use Title Case for noun phrases.
- Use sentence case and a final period for full sentences.
- Avoid openings like `The figure shows`.
- Escape literal LaTeX special characters.

## `table-title`

Use to convert a Chinese table description into an English table title.

Rules:
- Output only the title text.
- Do not include `Table 1:`.
- Prefer standard forms such as `Comparison with`, `Ablation Study on`, or `Results on` when appropriate.
- Avoid verbs like `showcase` or `depict`; prefer `show`, `compare`, or `present` when a verb is needed.
- Escape literal LaTeX special characters.

## `experiment-analysis`

Use to write paper-ready analysis from experiment tables or result text.

Procedure:
1. Read all values before writing.
2. Identify trends, comparisons, sensitivity, efficiency tradeoffs, and ablation implications.
3. Keep every claim grounded in the provided data.
4. Do not exaggerate small differences or invent significance.
5. Use `\paragraph{Concise Finding}` followed by analysis text for each major conclusion.

Output:
- Part 1 `[LaTeX]`: analysis paragraphs.
- Part 2 `[Translation]`: Chinese literal translation for verification.

## `reviewer-audit`

Use for a whole-paper review, especially when the user uploads a PDF or gives a full manuscript.

Procedure:
1. Evaluate contribution, rigor, consistency between claims and evidence, experiment coverage, and clarity.
2. Distinguish critical weaknesses from fixable presentation issues.
3. Make every criticism concrete: name the missing dataset, baseline, ablation, metric, or argument step when possible.
4. Do not apply a fixed harshness template; score based on actual contribution and evidence.

Output:
- Part 1 `[The Review Report]`: Summary, Strengths, Weaknesses (Critical), Rating.
- Part 2 `[Strategic Advice]`: root cause, fixability, action plan.

## `model-selection`

The upstream project includes practical model-selection notes based on the authors' survey and public creative-writing rankings. Treat these as time-sensitive opinions, not stable facts. If a user asks for current model recommendations, verify with current sources before relying on them.
