---
title: "Git's Data Model"
sources: [missing26-5, missing20-6]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 5 "Version Control and Git" (snapshots, history as a DAG, the data model in pseudocode, content addressing, references, repositories); in our own wording, the blob hash checked with shasum. -->

Git's command-line interface is notoriously inconsistent, but its underlying design is small and clean. An interface has to be memorised, a design can be understood, so the course explains Git bottom-up: first the data it stores, then each command as an operation on that data.

::: {#def-version-control-system .definition name="Version control system"}

A *version control system* records the history of a directory tree as a series of *snapshots*, each the complete state of the files at some moment, together with metadata: who made it, when, and a message saying why. It lets us return to old states, see who changed a line and why, develop in parallel and combine the results.

:::

::: {#def-git-objects .definition name="Blobs, trees and commits"}

Git stores three kinds of *objects*:

- a *blob* is the contents of a file, a sequence of bytes;
- a *tree* is a directory: a map from names to blobs and trees (with file modes);
- a *commit* is a snapshot: the top-level tree, a list of *parent* commits, an author, a committer and a message.

In pseudocode,

```
type blob   = array<byte>
type tree   = map<string, tree | blob>
type commit = struct { parents: array<commit>; author: string;
                       message: string; snapshot: tree }
```

:::

::: {#def-commit-graph .definition name="History as a directed acyclic graph"}

Each commit points to its parents, the commits it was made from: none for the first commit, one for an ordinary commit, two or more for a *merge* commit that combines parallel lines of development. The commits with these parent edges form a *directed acyclic graph* (DAG), the history of the repository. Commits are immutable: "changing" history creates new commits.

:::

::: {#def-content-addressing .definition name="Content addressing"}

Git stores every object in a map from *object ids* to objects, where the id of an object is the SHA-1 hash of its type, size and contents:

$$
\operatorname{id}(x) = \operatorname{SHA1}(h \,\|\, x),
$$

where $x$ is the object's contents, $h$ a header made of its type, a space, its length in bytes and a null byte (for a blob of $17$ bytes, `blob 17\0`), and $\|$ concatenation.

Objects refer to other objects by id: a tree lists the ids of its entries, a commit the id of its tree and of its parents.

:::

The file contents `git is wonderful` followed by a newline ($17$ bytes) are stored as the blob with id `4448adbf7ecd394f42ae135bbeed9676e894af85`; `printf 'blob 17\0git is wonderful\n' | shasum` computes the same value without Git. Content addressing has three consequences. Identical files are stored once. An id identifies an object's entire contents, so a commit id fixes the whole snapshot *and* its whole history, as the parents' ids are part of the hashed data. And tampering with any old object changes every id after it, which a collision-resistant hash makes detectable (@sec-cs-message-integrity-cryptographic-hash-functions).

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

::: {#def-git-reference .definition name="References and HEAD"}

A *reference* is a human-readable name for a commit id, such as the branch name `main`. References are mutable: committing on a branch moves its reference to the new commit. The special reference `HEAD` says "where we are": usually it names the current branch, and the parent of the next commit is the commit that `HEAD` leads to.

:::

A Git *repository* is then just two maps, `objects` (id $\to$ immutable object) and `references` (name $\to$ id), stored in the `.git` directory. Every Git command adds objects, moves references, or copies between the repository and the files on disk. Reading a command as "what does this do to the graph and the references?" is the key to using Git without memorised incantations; @sec-cs-version-control-branching-and-merging and @sec-cs-version-control-undoing-changes apply this view.
