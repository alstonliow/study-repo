---
title: "Commit Messages, Contributions and Code Review"
sources: [missing26-8]
requires: [cs/version-control/remotes]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 8 "Beyond code", contributing and code review); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-useful-comment to cpt-useful-comment, def-commit-message to cpt-commit-message, def-bug-report to cpt-bug-report, def-code-review-practice to cpt-code-review-practice. The session ses-message-demo is real output of a throwaway repository (Git 2.55.0, fixed author and dates, run by the owner from git-owner.sh); the message and code in it are made up. -->

Code is read far more often than it is written, mostly by people who lack the author's context: new teammates, maintainers, or the author six months later. What they need most, and what is lost first, is the *why*; the *what* can usually be read from the code itself.

## Writing for readers

::: {#cpt-useful-comment .concept name="Comments worth writing"}

A comment should say what the code cannot: why it is written this way. Kinds that nearly always pay off:

- a *TODO* with enough context to act on it ("this quadratic loop is fine for $n<100$; index it if inputs grow"), not just "optimise";
- a *reference* to the paper, specification or source the code follows, with any deviation from it;
- a *correctness argument* for non-obvious code;
- a *hard-learned lesson*: why an odd-looking incantation is needed;
- the *rationale for a constant*, even if it was chosen arbitrarily;
- a *load-bearing choice* that looks incidental ("must be ordered, iteration order matters below");
- a *why not*: why the obvious approach was avoided, so nobody "fixes" it later.

:::

A README answers, in this order, what the project does, why the reader should care, how to use it and how to install it: a one-line summary first, so a visitor can decide in seconds, then more depth, and usage before installation.

::: {#cpt-commit-message .concept name="Commit message"}

A commit message is a short *subject* line saying what the commit does, then, for anything not trivial, a *body* that records why: the problem that forced the change, the alternatives considered, the trade-offs and anything surprising. For complex changes a useful order is
$$
\text{problem} \;\to\; \text{solution} \;\to\; \text{implications}.
$$
Detail scales with difficulty: a typo fix needs only a subject, a subtle concurrency fix may deserve paragraphs.

:::

The commit history is the record that `git blame` and `git log` consult when someone asks why a line is the way it is (@cmd-git-log), so a message such as "fixed bug" wastes that record. Each commit should hold one coherent change (@ses-staging-demo): mixing a refactoring with a feature hides which change fixed what and slows review. A language model asked to write a message from the diff alone sees only the *what*; it helps more when it is told to ask for the missing *why*.

::: {#fig-collaboration-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionA] (0,0) -- (8,0) -- (6.4,1.2) -- (1.6,1.2) -- cycle; \node[lab] at (4,0.6) {users};
\draw[regionB] (1.6,1.3) -- (6.4,1.3) -- (5.2,2.3) -- (2.8,2.3) -- cycle; \node[lab] at (4,1.8) {contributors};
\draw[regionC] (2.8,2.4) -- (5.2,2.4) -- (4,3.4) -- cycle; \node[lab] at (4,2.75) {maintainers};
\node[tick, anchor=west] at (8.3,0.6) {$\times 10$ or more};
\node[tick, anchor=west] at (8.3,1.8) {$\times 10$};
\node[tick, anchor=west] at (8.3,2.8) {each with limited time};
\end{tikzpicture}
\end{center}
```

Users far outnumber contributors, who outnumber maintainers; every report and pull request competes for the scarce time at the top

:::


::: {#cpt-bug-report .concept name="Good bug report"}

A bug report should let a maintainer understand and reproduce the problem without a round of questions:

1. the *environment*: operating system, versions, relevant configuration;
2. what was *expected* and what *actually happened*;
3. precise *steps to reproduce*, ideally a *minimal reproducible example*, the smallest input that still shows the bug;
4. what has *already been tried*.

:::

Before filing, search for an existing issue and add to it instead. Security vulnerabilities are reported privately (many projects have a `SECURITY.md`), not in public. A short polite reminder after a couple of weeks is fine; "me too" comments are not.

A *pull request* (@sec-cs-version-control-remotes) should contain one isolated change, follow the project's `CONTRIBUTING.md`, and explain why the change is needed and why this is a good way to make it, pointing reviewers to the parts that need care. Contributions fall under the project's licence, which matters for copyleft licences such as the GPL. Code generated with AI tools is the contributor's responsibility like any other: accepting a change means the maintainers maintain it, so the contributor must understand it and make the case that it is worth that cost.

::: {#cpt-code-review-practice .concept name="Code review practice"}

Good review comments

- address the code, not the person;
- are actionable ("replace these globals by a configuration object") rather than vague;
- ask questions ("what happens if this is empty?") rather than issue orders;
- explain why a change is suggested;
- say which points block the merge and which are preferences;
- acknowledge what is done well, and stop before burying the author in nits.

:::

## Commands

::: {#cmd-git-commit-message .command name="git commit -m"}

`git commit -m "<subject>" -m "<body>"` records a commit with a message of several paragraphs: the first `-m` is the subject line, each further one a paragraph of the body (@cpt-commit-message). Without `-m`, the editor opens with the message to fill in.

`git log -1`
: print the last commit with its whole message

`git log --format='%h %s'`
: one line per commit: short id and subject

:::

::: {#cmd-gh-pr .command name="gh pr create"}

`gh pr create` opens a pull request for the current branch with the GitHub command-line tool; `--title` and `--body` set its text, and `gh pr view` shows it together with the review comments. The description follows the advice above: why the change, why this way, where to look.

:::

## Walkthrough

::: {#ses-message-demo .session name="A message that records why"}

A file `client.py` first holds a call `upload()`. The next change adds a retry count. The commit has a subject and a body that says what failed, what helped and what was tried and dropped; `git log` then shows it, and `git blame` and `git log -S` lead from a line back to the message:

```
$ git init
Initialized empty Git repository in /private/tmp/demo/c/.git/
$ git add client.py
$ git commit -m 'Retry failed uploads' -m 'Uploads over the flaky lab network failed about one time in ten and lost the file silently. Retrying three times brought the failure rate in the test below one in a thousand. A longer backoff was tried and dropped: it made the tool feel hung.'
[main 790261b] Retry failed uploads
 1 file changed, 1 insertion(+)
$ git log -1
commit 790261b7b7375744b8c9d42accb74a2e25e1c422
Author: Ada Demo <ada@example.com>
Date:   Thu Jan 1 11:44:00 2026 +0000

    Retry failed uploads
    
    Uploads over the flaky lab network failed about one time in ten and lost the file silently. Retrying three times brought the failure rate in the test below one in a thousand. A longer backoff was tried and dropped: it made the tool feel hung.
$ git log --format='%h %s'
790261b Retry failed uploads
4ea28ee add upload
$ git blame -s client.py
^4ea28ee 1) upload()
790261b7 2) retries = 3  # three tries survived the lab network in testing
$ git log -S"retries" --oneline
790261b Retry failed uploads
```

Months later, the line `retries = 3` leads through `git blame` to this commit, and its body answers the question "why three?" without anyone having to ask the author. A subject alone, such as "Fixed bug", would not.

:::

## Pitfalls

::: {#pit-message-what-only .pitfall name="A message that only repeats the diff"}

"Change retries to 3" says what the diff already shows. Say why.

:::

::: {#pit-bug-report-vague .pitfall name="A bug report without a reproduction"}

"It crashes" costs the maintainer a round of questions. Give the versions, the steps and the smallest input that still fails.

:::

::: {#pit-review-nits .pitfall name="Review that buries the author in nits"}

Mark what blocks the merge and what is a preference, and stop before the list outgrows the change.

:::

::: {.callout-note collapse="true" title="Optional: conventions for commit messages"}

Many projects ask for a subject of at most about 50 characters in the imperative mood ("Add", "Fix"), a blank line, and a body wrapped near 72 columns. Some add structured prefixes such as `fix:` or `feat:` so that release notes can be generated.

:::
