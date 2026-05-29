---
name: awesome-ai-research-writing
description: Academic thesis and research-paper writing prompt workflows distilled from Leey21/awesome-ai-research-writing. Use when drafting, translating, polishing, shortening, expanding, de-AI-ing, logic-checking, reviewing, captioning, analyzing experiments, planning figures, or choosing AI writing workflows for Chinese/English graduation theses, LaTeX papers, Word manuscripts, and AI/CS research papers.
---

# Awesome AI Research Writing

Use this skill to turn a thesis or paper-writing request into the right academic prompt workflow. It is especially useful for Chinese-speaking researchers writing English LaTeX papers or Chinese Word theses.

## Operating Rules

1. Identify the user's artifact and target: Chinese thesis text, English LaTeX, Word manuscript, experiment table, figure description, paper PDF, or writing plan.
2. Choose one workflow from the prompt playbook rather than applying generic polishing.
3. Preserve technical meaning, variables, citations, references, formulas, and experimental numbers. Do not invent claims, results, citations, or baselines.
4. Match the output container:
   - LaTeX paper text: keep LaTeX commands, escape special characters when generating new LaTeX, avoid Markdown styling.
   - Word Chinese thesis text: output plain Chinese text with full-width punctuation and no Markdown markers.
   - Captions/titles: output only the final caption/title unless the user asks for explanation.
   - Review/check tasks: report only material issues and keep comments actionable.
5. Use restrained academic style. Prefer clear, common words over ornate wording. Avoid unnecessary lists inside final paper prose.
6. When the user asks for a specific template, load `references/prompt-playbook.md` and follow the corresponding recipe.

## Workflow Selection

Use `references/prompt-playbook.md` for detailed prompt recipes. Quick routing:

- Chinese draft to English paper prose: use `zh-to-en-latex`.
- English paper text to Chinese reading translation: use `en-to-zh-reading`.
- Chinese Word thesis rewrite: use `zh-academic-rewrite`.
- Slightly shorten or expand English LaTeX: use `latex-shorten` or `latex-expand`.
- Deep English polishing: use `en-latex-polish`.
- Chinese polishing with minimal necessary edits: use `zh-word-polish`.
- Logic/finality check: use `logic-check`.
- Remove AI-like style: use `humanize-en-latex` or `humanize-zh-word`.
- Architecture or method figure planning: use `paper-architecture-figure`.
- Choose experiment plot type: use `experiment-plot-recommendation`.
- Figure/table title generation: use `figure-title` or `table-title`.
- Experiment result analysis: use `experiment-analysis`.
- Reviewer-style whole-paper review: use `reviewer-audit`.

## Graduation Thesis Bias

For graduation theses, favor clarity, traceability, and conservative editing over top-conference rhetorical compression. When the thesis is Chinese Word-based, prioritize native Chinese academic flow and Word-safe plain text. When the thesis is LaTeX-based, preserve commands and citation anchors.

## Source

This skill summarizes and adapts workflows from `Leey21/awesome-ai-research-writing` rather than copying the full prompt collection verbatim. Use the upstream repository for the original full prompt text when exact reproduction is required.
