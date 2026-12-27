---
title: "Stable Matching: Incentives of the Proposal Algorithm"
sources: [cs364a-10]
requires: [cs/agt/matching-markets/stable-matching]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 10, in our own wording. Stable matching itself is in the note it requires; the statements here concern who can lie profitably. The proof of the first statement is Problem 17 of Problem Set 3. -->

Stable matching is the canonical mechanism design problem without money (medical residents to hospitals, children to schools). In @def-stable-matching jobs and candidates play the roles that "men" and "women" play in the literature; here the proposers are the *men* and the receivers the *women*, and a stable matching has no *blocking pair*: unmatched $u,v$ such that $u$ prefers $v$ to its mate and $v$ prefers $u$ to hers. The proposal algorithm of @def-propose-and-reject, in which unattached men propose to their favourite woman who has not rejected them and women keep their best offer, terminates after at most $n^2$ proposals with a stable matching, and its outcome is man-optimal (@thm-job-optimal). What does it do to incentives?

::: {#thm-gs-men-dsic .theorem name="Proposers cannot gain by lying"}

In the proposal algorithm run on reported preference lists, a man who reports a false total order can only be matched to a woman that he (truly) likes no more than the woman he gets when he is truthful. Reporting the truth is a dominant strategy for every man.

:::

The proof is left as an exercise (@prob-cs364ap-3-q17). The women have no such guarantee.

::: {#exm-gs-women-manipulate .example name="Receivers can gain by lying"}

Men $a,b,c$ and women $X,Y,Z$. The men's lists are $a:X>Y>Z$, $b:Y>X>Z$, $c:X>Y>Z$. The women's lists are $X:b>a>c$, $Y:a>b>c$, $Z:$ arbitrary.

1. *Truthful.* $a$ and $c$ propose to $X$; she keeps $a$ and rejects $c$. $c$ proposes to $Y$, who keeps $b$ (she prefers $b$ to $c$). $c$ proposes to $Z$. The result is $\{aX,bY,cZ\}$: $X$ gets $a$, her second choice.

2. *$X$ lies* by reporting $b>c>a$. Now $X$ keeps $c$ over $a$; $a$ proposes to $Y$, who prefers $a$ to $b$ and rejects $b$; $b$ proposes to $X$, who prefers $b$ to $c$ and rejects $c$; $c$ proposes to $Y$, is rejected, and ends at $Z$. The result is $\{aY,bX,cZ\}$: $X$ gets $b$, her true first choice.

So the proposal algorithm is not DSIC for the women (@prob-cs364ae-5-q44).

:::

::: {#fig-stable-matching-incentives-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.9cm]
\foreach \j/\y in {a/2,b/1,c/0} \node[small vertex] (m\j) at (0,\y) {$\j$};
\foreach \j/\y in {X/2,Y/1,Z/0} \node[small vertex] (w\j) at (2.2,\y) {$\j$};
\draw[emph] (ma)--(wX) (mb)--(wY) (mc)--(wZ);
\foreach \j/\y in {a/2,b/1,c/0} \node[small vertex] (n\j) at (4.2,\y) {$\j$};
\foreach \j/\y in {X/2,Y/1,Z/0} \node[small vertex] (v\j) at (6.4,\y) {$\j$};
\draw[hl] (na)--(vY) (nb)--(vX) (nc)--(vZ);
\node[tick] at (1.1,2.8) {truthful};
\node[tick] at (5.3,2.8) {$X$ lies};
\end{tikzpicture}
\end{center}
```

The matchings of @exm-gs-women-manipulate: when $X$ lies she gets $b$ instead of $a$.

:::

::: {#rmk-stable-matching-incentives-group}

The proposers' DSIC property does not extend to groups, and no mechanism that returns a stable matching is DSIC for both sides. The proposal algorithm in this form is the one used to match medical residents to hospitals.

:::
