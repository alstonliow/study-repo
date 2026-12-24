---
title: "Edit Distance"
sources: []
requires: [cs/algorithm-design/lcs]
status: draft
---

<!-- Added 2026-11-26 for the CSES problem Edit Distance, in our own wording. TODO: add a source. -->

How many single-character edits turn one string into another? This is the *Levenshtein distance*, solved by a table like the one for longest common subsequences (@sec-cs-algorithm-design-lcs).

::: {#def-edit-distance .definition name="Edit distance"}

For strings $A=a_1\dots a_m$ and $B=b_1\dots b_n$, an *edit* is the insertion of a character, the deletion of a character, or the replacement of a character by another one. The edit distance $d(A,B)$ is the smallest number of edits that turn $A$ into $B$. Let $D(i,j)=d(a_1\dots a_i,\,b_1\dots b_j)$.

:::

::: {#thm-edit-distance .theorem name="Edit distance recurrence"}

$D(i,0)=i$, $D(0,j)=j$, and for $i,j\ge1$

$$
\begin{aligned}
D(i,j)=\min\bigl\{&D(i-1,j)+1,\ \ D(i,j-1)+1,\\
&D(i-1,j-1)+[a_i\ne b_j]\bigr\}.
\end{aligned}
$$

The table is filled in $O(mn)$ time and $d(A,B)=D(m,n)$.

:::

::: {.proof}

1. *Base cases.* Turning a prefix of length $i$ into the empty string needs $i$ deletions, and the other way round $j$ insertions; fewer edits cannot change the length by $i$.

2. *Last column of an optimal edit sequence.* Align the two strings: every optimal sequence of edits can be written as an alignment in which each position of $A$ is matched to a position of $B$, deleted, or replaced, and each remaining position of $B$ is inserted. Look at how the last characters $a_i$ and $b_j$ are treated.

3. *Cases.* Either $a_i$ is deleted (cost $1$ plus an optimal alignment of $a_1..a_{i-1}$ with $b_1..b_j$), or $b_j$ is inserted (cost $1$ plus $D(i,j-1)$), or $a_i$ is matched with $b_j$ (cost $[a_i\ne b_j]$ plus $D(i-1,j-1)$). Each remainder must itself be optimal, otherwise it could be replaced to improve the whole.

4. *Time.* $(m+1)(n+1)$ entries with three lookups each.

:::

::: {#exm-edit-distance-1 .example name="LOVE to MOVIE"}

For $A=\text{LOVE}$ and $B=\text{MOVIE}$ the distance is $2$: replace L by M, and insert I before E. The table below (rows $A$, columns $B$) ends in $D(4,5)=2$.

:::

::: {#fig-edit-distance-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.8cm,y=0.8cm]
\foreach \r/\row in {0/{0,1,2,3,4,5},1/{1,1,2,3,4,5},2/{2,2,1,2,3,4},3/{3,3,2,1,2,3},4/{4,4,3,2,2,2}} {
  \foreach \v [count=\c from 0] in \row {
    \draw[cell frame] (\c,-\r) rectangle +(0.8,0.8);
    \node[lab] at (\c+0.4,-\r+0.4) {$\v$};
  }
}
\foreach \ch [count=\c from 1] in {M,O,V,I,E} {\node[lab] at (\c+0.4,1.1) {\ch};}
\foreach \ch [count=\r from 1] in {L,O,V,E} {\node[lab] at (-0.4,-\r+0.4) {\ch};}
\draw[hl cell] (5,-4) rectangle +(0.8,0.8);
\end{tikzpicture}
\end{center}
```

@exm-edit-distance-1: the table $D$ for LOVE and MOVIE, with $D(4,5)=2$ highlighted.

:::

```{=latex}
\begin{algorithm}
\caption{Edit distance with an edit script}
\begin{algorithmic}
\INPUT $A$, $B$ and $c=[A[i]\ne B[j]]$
\OUTPUT $D(|A|,|B|)$ and a script $E$
\STATE $D(i,0)\gets i$; $D(0,j)\gets j$
\FOR{each cell $(i,j)$, row by row}
    \STATE $D(i,j)\gets\min\{D(i-1,j),D(i,j-1)\}+1$
    \STATE $D(i,j)\gets\min\{D(i,j),D(i-1,j-1)+c\}$
\ENDFOR
\STATE $E\gets$ empty; $i\gets|A|$; $j\gets|B|$
\WHILE{$i>0$ or $j>0$}
    \IF{$i>0$ and $D(i,j)=D(i-1,j)+1$}
        \STATE put delete $A[i]$ in front of $E$; $i\gets i-1$
    \ELSIF{$D(i,j)=D(i,j-1)+1$}
        \STATE put insert $B[j]$ in front of $E$; $j\gets j-1$
    \ELSE
        \STATE put keep or replace $A[i]$ in front of $E$
        \STATE $i\gets i-1$; $j\gets j-1$
    \ENDIF
\ENDWHILE
\RETURN $D(|A|,|B|)$ and $E$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-edit-distance-2 .animation}
The table of the edit distance from LOVE to MOVIE, filled row by row, and the walk back from the bottom right corner that reads off one shortest sequence of edits.
:::

With only insertions and deletions the distance is $m+n-2\,\mathrm{LCS}(A,B)$ (@sec-cs-algorithm-design-lcs). Keeping only two rows of the table reduces the memory to $O(n)$, and an optimal sequence of edits is recovered by following back from $(m,n)$ to a predecessor attaining the minimum.
