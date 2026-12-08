---
title: "Language Servers and AI Completion"
sources: [missing26-3]
requires: [cs/editors/modal-editing]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 3 "Code intelligence and language servers", "AI-powered development" and "Extensions"; in our own wording, the completion example our own. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-language-server to cpt-language-server, def-ai-coding-assistance to cpt-ai-coding-assistance. The session ses-lsp-demo is real: a short Python client (not shown) speaks the protocol to clangd from the Xcode command line tools. -->

Beyond editing text, a development environment helps by *understanding* the code: it knows which fields an object has, where a function is defined and which imports are unused. Modern editors obtain this understanding from separate programs, language servers, and increasingly from language models.

## Concepts

::: {#cpt-language-server .concept name="Language server"}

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


::: {#cpt-ai-coding-assistance .concept name="Forms of AI coding assistance"}

Large language models assist programming in three main forms:

1. *autocomplete*: the model proposes a continuation at the cursor as one types, using the surrounding code, names, docstrings and comments as its prompt;
2. *inline chat*: one selects a region, describes a change in words, and the model proposes an edit of that region;
3. *coding agents*: the model plans and carries out multi-step tasks itself, reading files, running commands and editing several files.

:::

## Commands

::: {#cmd-lsp-requests .command name="LSP requests"}

An editor talks to a language server by JSON messages on the server's stdin and stdout, each with a `Content-Length` header. The requests behind the features above are:

`initialize`, `textDocument/didOpen`
: start the server for a project; tell it the text of a file

`textDocument/definition`, `textDocument/references`
: where a symbol is defined; every use of it

`textDocument/hover`
: documentation and type of the symbol at a position

`textDocument/publishDiagnostics`
: sent by the server, unasked, with the errors and warnings of a file

:::

## Walkthrough

::: {#ses-lsp-demo .session name="Asking a language server"}

A C file defines `add` on line 1 and calls it on lines 5 and 6; a second file uses an undeclared name. The script `lsp.py` starts `clangd`, opens both files and prints the answers to three requests and the diagnostics (positions in the protocol count from 0; the script prints line numbers from 1):

```
$ cat -n main.c
     1	int add(int a, int b) { return a + b; }
     2	
     3	int main(void) {
     4	  int s;
     5	  s = add(1, 2);
     6	  return add(s, 3);
     7	}
$ cat -n bad.c
     1	int f(void) {
     2	  return missing + 1;
     3	}
$ python3 lsp.py
server: clangd
definition of the call on line 5 -> line 1
hover: function add |  | → int | Parameters: | - int a | - int b |  | int add(int a, int b)
references: [1, 5, 6]
diagnostic line 2 : Use of undeclared identifier 'missing'
```

The server answered *definition* from the call on line 5 with a location on line 1, *hover* with the signature and parameters of `add`, and *references* with the three lines where the name occurs. For the second file it pushed a diagnostic by itself, as a compiler would, but without any build.

:::

## Pitfalls

::: {#pit-ai-wrong-place .pitfall name="Autocomplete writes only after the cursor"}

A completion may put an `import` inside a function body or use a wrong name. Autocomplete is steered by what precedes the cursor: a function named `extract_links` or a docstring "return all Markdown links in `content`" leads to a better completion than `extract(content)`. Inline chat can change existing code.

:::

::: {#pit-ai-unreviewed .pitfall name="Treating a proposal as a result"}

In all three forms the proposal is code to be read and tested like any other (@sec-cs-build-and-release-testing-and-coverage).

:::

::: {#pit-lsp-wrong-environment .pitfall name="The server does not see the environment"}

Correct imports are flagged as missing when the server runs another interpreter than the project. Point the editor at the project's environment.

:::

::: {.callout-note collapse="true" title="Optional: other extensions"}

*Remote development* runs the editor locally but the code, language servers and programs on another machine over SSH (@cmd-ssh); *development containers* run the tools inside a container with a fixed environment (@sec-cs-build-and-release-packaging-and-containers); and several people can edit the same file at once.

:::
