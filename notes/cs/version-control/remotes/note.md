---
title: "Remotes and Collaboration Hosts"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/branching-and-merging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 5 "Version control", 2020 Lecture 6: remotes, fetch, pull, push, GitHub); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-git-remote to cmd-git-remote, def-remote-tracking-branch to cpt-remote-tracking-branch, def-fetch-pull-push to cmd-git-fetch. The session ses-remote-demo is real output of throwaway repositories (Git 2.55.0, a bare repository on disk as the remote, fixed author and dates, run by the owner from git-owner.sh). -->

Collaboration needs copies of the repository on several machines and a way to exchange new commits. Because commits are immutable objects named by their hashes (@cpt-content-addressing), exchanging history reduces to copying the objects the other side lacks and updating a few references.

## Concepts

::: {#cpt-remote-tracking-branch .concept name="Remote and remote-tracking branch"}

A *remote* is another repository that Git knows by a short name and a URL; `origin` is the conventional name of the repository a clone came from. For each branch of a remote, Git keeps a local read-only reference such as `origin/main`, recording where that branch was the last time we talked to the remote. A local branch may have an *upstream*, the remote-tracking branch it is compared with and pulled from.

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


`git push` only moves a remote branch *forward*: if the remote branch has commits we do not have, the push is refused, since moving the branch would drop them from it. We first fetch and merge (or rebase), then push again.

Git is not GitHub: Git is the version control tool, while GitHub, GitLab and Bitbucket are hosts that store repositories and add collaboration features. GitHub's way of contributing to a project one cannot push to is the *pull request*. One *forks* the repository (a copy under one's own account), pushes a branch with the change to the fork, and asks the maintainers to merge that branch; they review it, discuss and request changes, and merge it if they accept it (@sec-cs-version-control-collaboration).

## Commands

::: {#cmd-git-remote .command name="git remote"}

`git remote -v` lists the remotes with their URLs, and `git remote add <name> <url>` adds one. `git branch --set-upstream-to=origin/main` names the upstream of the current branch (`git push -u` does it while pushing).

:::

::: {#cmd-git-clone .command name="git clone"}

`git clone <url>` copies a repository: all objects, a remote `origin`, and a local branch for the remote's default branch.

`--depth=1`
: a *shallow* clone with only the latest snapshot, faster when the history is not needed

:::

::: {#cmd-git-fetch .command name="git fetch"}

`git fetch` downloads the remote's new objects and updates the remote-tracking branches; local branches do not change. After it, `git merge origin/main` brings the local branch up to date (@cmd-git-merge).

:::

::: {#cmd-git-pull .command name="git pull"}

`git pull` is `git fetch`, then a merge of the upstream into the current branch.

`--rebase`
: rebase the local commits onto the upstream instead of merging (@cpt-git-rebase)

:::

::: {#cmd-git-push .command name="git push"}

`git push <remote> <local>:<remote-branch>` uploads the objects the remote lacks and moves the remote's branch to the commit of `local`.

`-u`
: remember the remote branch as the upstream, so later `git push` and `git pull` need no arguments

`--force-with-lease`
: overwrite the remote branch only if it is still where our last fetch saw it; plain `--force` discards the remote's extra commits

:::

## Walkthrough

::: {#ses-remote-demo .session name="Two clones and a rejected push"}

A bare repository `origin.git` plays the remote. Alice clones it (empty), commits and pushes; Bob clones it. Then Alice pushes a second commit, Bob fetches and sees it, and fast-forwards:

```
$ git init --bare origin.git
Initialized empty Git repository in /private/tmp/demo/r/origin.git/
$ git clone origin.git alice
Cloning into 'alice'...
warning: You appear to have cloned an empty repository.
done.
$ cd alice
$ git commit -m "first"
[main (root-commit) e22666b] first
 1 file changed, 1 insertion(+)
 create mode 100644 f.txt
$ git push -u origin main
To /tmp/demo/r/origin.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
$ cd ..
$ git clone origin.git bob
Cloning into 'bob'...
done.
$ cd bob; git log --oneline; git remote -v
e22666b first
origin	/tmp/demo/r/origin.git (fetch)
origin	/tmp/demo/r/origin.git (push)
$ cd ../alice
$ git commit -am "alice: second"
[main 8b00c38] alice: second
 1 file changed, 1 insertion(+)
$ git push
To /tmp/demo/r/origin.git
   e22666b..8b00c38  main -> main
$ cd ../bob
$ git fetch
From /tmp/demo/r/origin
   e22666b..8b00c38  main       -> origin/main
$ git status -sb
## main...origin/main [behind 1]
$ git log --oneline --all
8b00c38 alice: second
e22666b first
$ git merge origin/main
Updating e22666b..8b00c38
Fast-forward
 f.txt | 1 +
 1 file changed, 1 insertion(+)
$ git commit -m "bob: add g"
[main a8f5e29] bob: add g
 1 file changed, 1 insertion(+)
 create mode 100644 g.txt
$ git push
To /tmp/demo/r/origin.git
   8b00c38..a8f5e29  main -> main
$ cd ../alice
$ git commit -am "alice: third"
[main 6db6d56] alice: third
 1 file changed, 1 insertion(+)
$ git push
To /tmp/demo/r/origin.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/tmp/demo/r/origin.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
$ git pull --rebase
From /tmp/demo/r/origin
   8b00c38..a8f5e29  main       -> origin/main
Rebasing (1/1)
Successfully rebased and updated refs/heads/main.
$ git push
To /tmp/demo/r/origin.git
   a8f5e29..3a0226a  main -> main
$ git log --oneline --graph --all
* 3a0226a alice: third
* a8f5e29 bob: add g
* 8b00c38 alice: second
* e22666b first
```

After `git fetch`, `git status -sb` showed that Bob's `main` was behind `origin/main` while the local branch had not moved; `git merge origin/main` then fast-forwarded it (@fig-remotes-1). Bob's push added a commit that Alice did not have, so Alice's next `git push` was rejected: her branch could not move the remote's forward without dropping Bob's commit. `git pull --rebase` replayed her commit on top of Bob's, and the following push was accepted.

:::

## Pitfalls

::: {#pit-push-force .pitfall name="git push --force on a shared branch"}

It discards the commits others have pushed and fetched. If a forced push is needed after a rebase of one's own branch, use `--force-with-lease`.

:::

::: {#pit-pull-surprise .pitfall name="git pull merges without looking"}

A pull can create a merge commit or conflicts in the middle of other work. `git fetch` first and look (`git log --oneline HEAD..origin/main`) when unsure.

:::

::: {#pit-no-upstream .pitfall name="No upstream set"}

`git push` fails on a new branch until `git push -u origin <branch>` has been run once.

:::

::: {.callout-note collapse="true" title="Optional: forks and upstream remotes"}

In a fork workflow the clone has two remotes: `origin` (the fork) and, by convention, `upstream` (the original project), added with `git remote add upstream <url>`; `git fetch upstream` then brings in the maintainers' work.

:::
