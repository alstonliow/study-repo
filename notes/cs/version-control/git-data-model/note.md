---
title: "Git's Data Model"
sources: [missing26-5, missing20-6]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 5 "Version control", 2020 Lecture 6: Git's data model); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-version-control-system to cpt-version-control-system, def-git-objects to cpt-git-objects, def-commit-graph to cpt-commit-graph, def-content-addressing to cpt-content-addressing, def-git-reference to cpt-git-reference. -->

Git's command-line interface is notoriously inconsistent, but its underlying design is small and clean. An interface has to be memorised, a design can be understood, so the course explains Git bottom-up: first the data it stores, then each command as an operation on that data.

## How Git stores history

::: {#cpt-version-control-system .concept name="Version control system"}

A *version control system* records the history of a directory tree as a series of *snapshots*, each the complete state of the files at some moment, together with metadata: who made it, when, and a message saying why. It lets us return to old states, see who changed a line and why, develop in parallel and combine the results.

:::

::: {#cpt-git-objects .concept name="Blobs, trees and commits"}

Git stores three kinds of *objects*: a *blob* is the contents of a file, a sequence of bytes; a *tree* is a directory, a map from names to blobs and trees (with file modes); a *commit* is a snapshot: the top-level tree, a list of *parent* commits, an author, a committer and a message. In pseudocode,

```
type blob   = array<byte>
type tree   = map<string, tree | blob>
type commit = struct { parents: array<commit>; author: string;
                       message: string; snapshot: tree }
```

:::

::: {#cpt-commit-graph .concept name="History as a directed acyclic graph"}

Each commit points to its parents, the commits it was made from: none for the first commit, one for an ordinary commit, two or more for a *merge* commit that combines parallel lines of development. The commits with these parent edges form a *directed acyclic graph* (DAG), the history of the repository. Commits are immutable: "changing" history creates new commits.

:::

::: {#cpt-content-addressing .concept name="Content addressing"}

Git stores every object in a map from *object ids* to objects, where the id of an object is the SHA-1 hash of its type, size and contents:
$$
\operatorname{id}(x) = \operatorname{SHA1}(h \,\|\, x),
$$
where $x$ is the object's contents, $h$ a header made of its type, a space, its length in bytes and a null byte (for a blob of $17$ bytes, `blob 17\0`), and $\|$ concatenation. Objects refer to other objects by id: a tree lists the ids of its entries, a commit the id of its tree and of its parents.

:::

Content addressing has three consequences. Identical files are stored once. An id identifies an object's entire contents, so a commit id fixes the whole snapshot *and* its whole history, as the parents' ids are part of the hashed data. And tampering with any old object changes every id after it, which a collision-resistant hash makes detectable (@sec-cs-message-integrity-cryptographic-hash-functions).

::: {#fig-git-data-model-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\foreach \n/\x in {c1/0, c2/1.6, c3/3.2, c4/4.8} { \node[box] (\n) at (\x,0) {}; }
\node[box] (f1) at (4.8,-1.4) {}; \node[box] (f2) at (6.4,-1.4) {};
\node[hl box] (m) at (8.0,0) {};
\draw[->] (c2) -- (c1); \draw[->] (c3) -- (c2); \draw[->] (c4) -- (c3);
\draw[->] (f1) -- (c3); \draw[->] (f2) -- (f1);
\draw[->] (m) -- (c4); \draw[->] (m) -- (f2);
\node[lab] (main) at (8.0,1.2) {\texttt{main}}; \draw[->, emph] (main) -- (m);
\node[lab] (head) at (9.6,1.2) {\texttt{HEAD}}; \draw[->, emph] (head) -- (main);
\node[lab] (feat) at (6.4,-2.5) {\texttt{feature}}; \draw[->, emph] (feat) -- (f2);
\node[tick] at (8.0,-0.6) {merge commit};
\node[tick] at (2.4,-1.1) {arrows point to parents};
\end{tikzpicture}
\end{center}
```

A commit graph: history branches after the third commit and is merged again by a commit with two parents. The references `main` and `feature` point to commits, and `HEAD` points to the current branch

:::


::: {#cpt-git-reference .concept name="References and HEAD"}

A *reference* is a human-readable name for a commit id, such as the branch name `main`. References are mutable: committing on a branch moves its reference to the new commit. The special reference `HEAD` says "where we are": usually it names the current branch, and the parent of the next commit is the commit that `HEAD` leads to.

:::

A Git *repository* is then just two maps, `objects` (id $\to$ immutable object) and `references` (name $\to$ id), stored in the `.git` directory. Every Git command adds objects, moves references, or copies between the repository and the files on disk. Reading a command as "what does this do to the graph and the references?" is the key to using Git without memorised incantations; @sec-cs-version-control-branching-and-merging and @sec-cs-version-control-undoing-changes apply this view.

## Commands

::: {#cmd-git-init .command name="git init"}

`git init` creates an empty repository in the directory `.git`; `git clone <url>` copies an existing one (@cmd-git-fetch).

:::

::: {#cmd-git-cat-file .command name="git cat-file, git hash-object"}

These two plumbing commands show the objects of @cpt-git-objects.

`git hash-object <file>`
: print the id the contents of the file would have as a blob (@cpt-content-addressing)

`git cat-file -t <id>`, `-p <id>`
: the type of an object; its contents, printed readably

`<rev>^{tree}`, `<rev>:<path>`
: the tree of a commit; the object at a path in a commit

:::

`git rev-parse <name>` prints the commit id a reference stands for.

## Walkthrough

::: {#ses-git-objects .session name="Looking at the objects of a two-commit repository"}

The file `f.txt` holds the line `git is wonderful`. Its blob id is the SHA-1 of `blob 17\0git is wonderful\n` (@cpt-content-addressing); `shasum` of that string gives the same value without Git. We commit it, then look at the commit, its tree and its blob:

```
$ git init
Initialized empty Git repository in /private/tmp/demo/m/.git/
$ git hash-object f.txt
4448adbf7ecd394f42ae135bbeed9676e894af85
$ git add f.txt
$ git commit -m "first"
[main (root-commit) bc58c75] first
 1 file changed, 1 insertion(+)
 create mode 100644 f.txt
$ git cat-file -t HEAD
commit
$ git cat-file -p HEAD
tree 889646498b8c2c39d9d9c1b0515086546bba8adf
author Ada Demo <ada@example.com> 1767261900 +0000
committer Ada Demo <ada@example.com> 1767261900 +0000

first
$ git cat-file -p HEAD^{tree}
100644 blob 4448adbf7ecd394f42ae135bbeed9676e894af85	f.txt
$ git cat-file -p HEAD:f.txt
git is wonderful
$ git commit -am "second"
[main bb35e7e] second
 1 file changed, 1 insertion(+)
$ git cat-file -p HEAD
tree e274612a9ea049f938de79db8d585d7020c59065
parent bc58c758bf3adf1233780eea8701170791465031
author Ada Demo <ada@example.com> 1767262260 +0000
committer Ada Demo <ada@example.com> 1767262260 +0000

second
$ git log --oneline
bb35e7e second
bc58c75 first
$ cat .git/HEAD
ref: refs/heads/main
$ cat .git/refs/heads/main
bb35e7e13ef330fc58e8b2add03d86d84d97327f
$ ls .git/objects | head -3
44
88
a2
```

The commit names its tree and, from the second commit on, its parent; the tree lists the blob under the file name; `HEAD` is a reference to the branch `main`, and the branch file holds the id of the newest commit (@cpt-git-reference). All of it is the two maps of objects and references of the text.

:::

## Pitfalls

::: {#pit-git-snapshot-not-diff .pitfall name="Commits are snapshots, not diffs"}

A commit stores the whole tree; `git show` computes the difference to the parent on demand. Moving or renaming a file is therefore not recorded as such; Git detects it by comparing contents.

:::

::: {#pit-git-empty-dirs .pitfall name="Empty directories are not stored"}

A tree lists blobs and trees, so a directory with no files does not exist in a commit. Put a placeholder file such as `.gitkeep` in it.

:::

::: {#pit-git-sha1 .pitfall name="Ids are not secrets"}

An id fixes contents, but anyone who can guess the contents can compute the id. Do not use an object id as an access token.

:::

::: {.callout-note collapse="true" title="Optional: SHA-256 and packfiles"}

Newer repositories can use SHA-256 instead of SHA-1 (`git init --object-format=sha256`). On disk, many objects are packed together and stored as differences against similar ones (*packfiles*), which is why `.git` is much smaller than the sum of its snapshots.

:::
