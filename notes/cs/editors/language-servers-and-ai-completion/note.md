---
title: "Language Servers and AI Completion"
sources: [missing26-3]
requires: [cs/editors/modal-editing]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 3 "Code intelligence and language servers", "AI-powered development" and "Extensions"; in our own wording, the completion example our own. -->

Beyond editing text, a development environment helps by *understanding* the code: it knows which fields an object has, where a function is defined and which imports are unused. Modern editors obtain this understanding from separate programs, language servers, and increasingly from language models.

::: {#def-language-server .definition name="Language server"}

A *language server* is a program that analyses source code of one language and answers an editor's questions about it through the *Language Server Protocol* (LSP): completions at a position, the definition of a symbol, all references to it, documentation on hover, diagnostics (errors and warnings) and formatting edits. The editor runs the server in the background and shows the answers.

:::

The typical features this gives are:

- completion that knows types, e.g. the fields and methods offered after `object.`;
- inline documentation on hover and in the completion list;
- *jump to definition* from a use, and its inverse, *find references*;
- organising imports: adding missing ones, removing unused ones;
- formatting, type errors and lint warnings as one types (@sec-cs-build-and-release-formatting-linting-and-ci).

A language server often needs to know the project's environment, for example which Python interpreter and installed packages to use (@sec-cs-build-and-release-dependencies-and-environments); otherwise it reports correct imports as missing.

::: {#fig-language-servers-and-ai-completion-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\foreach \e [count=\i] in {VS Code, Vim, Emacs} { \node[box] (e\i) at (0,1.6-1.1*\i) {\e}; }
\foreach \l [count=\i] in {Python, Rust, C++} { \node[box] (l\i) at (7,1.6-1.1*\i) {\l\ server}; }
\node[hl box] (p) at (3.5,-0.6) {LSP};
\foreach \i in {1,2,3} { \draw[<->] (e\i) -- (p); \draw[<->] (p) -- (l\i); }
\node[tick] at (3.5,-2.6) {$m$ editors + $n$ servers instead of $m\cdot n$ integrations};
\end{tikzpicture}
\end{center}
```

With a common protocol each editor implements LSP once and each language once, so $m$ editors and $n$ languages need $m+n$ components rather than $m \cdot n$ separate plug-ins

:::

::: {#def-ai-coding-assistance .definition name="Forms of AI coding assistance"}

Large language models assist programming in three main forms:

1. *autocomplete*: the model proposes a continuation at the cursor as one types, using the surrounding code, names, docstrings and comments as its prompt;
2. *inline chat*: one selects a region, describes a change in words, and the model proposes an edit of that region;
3. *coding agents*: the model plans and carries out multi-step tasks itself, reading files, running commands and editing several files.

:::

Autocomplete is steered by what precedes the cursor. A function named `extract(content)` may be completed with something generic, while the name `extract_links` or a docstring saying "return all Markdown links in `content`" leads to a completion that does that. Since autocomplete only writes *after* the cursor, it may also put code in the wrong place, such as an `import` inside the function body; inline chat can change existing code and fix such things. In all three forms the proposal is code to be read and tested like any other, not a result.

IDEs are extended further by plug-ins. Among the most useful: *remote development*, where the editor runs locally but the code, language servers and programs run on another machine over SSH (@def-ssh); *development containers*, which run the tools inside a container with a fixed environment (@sec-cs-build-and-release-packaging-and-containers); and collaborative editing of the same file by several people.
