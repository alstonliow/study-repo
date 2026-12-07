---
title: "Remotes and Collaboration Hosts"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/branching-and-merging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 5 "Remotes" and "Miscellaneous" (GitHub, pull requests, other hosts), with "Advanced Git" for shallow clones; in our own wording. -->

Collaboration needs copies of the repository on several machines and a way to exchange new commits. Because commits are immutable objects named by their hashes (@def-content-addressing), exchanging history reduces to copying the objects the other side lacks and updating a few references.

::: {#def-git-remote .definition name="Remote"}

A *remote* is another repository that Git knows by a short name and a URL; `origin` is the conventional name of the repository a clone came from. `git remote -v` lists the remotes and `git remote add name url` adds one.

:::

::: {#def-remote-tracking-branch .definition name="Remote-tracking branch"}

For each branch of a remote, Git keeps a local read-only reference such as `origin/main`, recording where that branch was the last time we talked to the remote. A local branch may have an *upstream*, the remote-tracking branch it is compared with and pulled from (`git branch --set-upstream-to=origin/main`).

:::

::: {#def-fetch-pull-push .definition name="Clone, fetch, pull and push"}

| command | effect |
|---|---|
| `git clone url` | copy a repository: all objects, a remote `origin`, and a local branch for the remote's default branch |
| `git fetch` | download the remote's new objects and update the remote-tracking branches; local branches do not change |
| `git pull` | `git fetch`, then merge the upstream into the current branch (`git pull --rebase`: rebase onto it) |
| `git push remote local:remote` | upload the objects the remote lacks and move the remote's branch `remote` to the commit of `local` |

`git clone --depth=1 url` makes a *shallow* clone with only the latest snapshot, which is faster when the history is not needed.

:::

::: {#fig-remotes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionB] (-0.5,-0.9) rectangle (5.4,1.4); \node[lab] at (2.45,1.1) {remote \texttt{origin}};
\foreach \n/\x in {a/0, b/1.3, c/2.6, d/3.9} { \node[box] (r\n) at (\x,0) {\texttt{\n}}; }
\draw[->] (rb) -- (ra); \draw[->] (rc) -- (rb); \draw[->] (rd) -- (rc);
\node[tick] at (3.9,0.6) {\texttt{main}};
\draw[regionA] (-0.5,-4.1) rectangle (5.4,-1.6); \node[lab] at (2.45,-1.9) {local repository};
\foreach \n/\x in {a/0, b/1.3} { \node[box] (l\n) at (\x,-3.0) {\texttt{\n}}; }
\foreach \n/\x in {c/2.6, d/3.9} { \node[hl box] (l\n) at (\x,-3.0) {\texttt{\n}}; }
\draw[->] (lb) -- (la); \draw[->] (lc) -- (lb); \draw[->] (ld) -- (lc);
\node[tick] at (1.3,-3.6) {\texttt{main}}; \node[tick] at (3.9,-3.6) {\texttt{origin/main}};
\draw[->, emph] (5.6,0) to[bend left=30] node[lab, right] {\texttt{git fetch}} (5.6,-3.0);
\end{tikzpicture}
\end{center}
```

After `git fetch`, the new commits `c` and `d` are present locally and `origin/main` points to `d`, but the local `main` still points to `b`; `git merge origin/main` (or `git pull` in one step) fast-forwards it

:::

`git push` only moves a remote branch *forward*: if the remote branch has commits we do not have, the push is refused, since moving the branch would drop them from it. We first fetch and merge (or rebase), then push again. `git push --force` overrides this check and discards the remote's extra commits, which is why history that others have fetched should not be rewritten (@def-git-rebase); `--force-with-lease` forces only if the remote branch is still where our last fetch saw it.

Git is not GitHub: Git is the version control tool, while GitHub, GitLab and Bitbucket are hosts that store repositories and add collaboration features. GitHub's way of contributing to a project one cannot push to is the *pull request*. One *forks* the repository (a copy under one's own account), pushes a branch with the change to the fork, and asks the maintainers to merge that branch; they review it, discuss and request changes, and merge it if they accept it (@sec-cs-version-control-collaboration).
