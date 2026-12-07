---
title: "Dihedral Groups"
sources: [camia-groups-1]
requires: [math/algebra/group-basics/cyclic-groups]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 1.4, in our own wording; the verification of the multiplication rule is ours. -->

The symmetries of a regular $n$-gon are the standard first example of a non-abelian group.

::: {#def-dihedral-group .definition name="Dihedral group"}

For $n\ge3$ the *dihedral group* $D_{2n}$ is the group of symmetries (rotations and reflections) of a regular $n$-gon, under composition. It has order $2n$. Let $r$ be the rotation by $2\pi/n$ and $s$ a reflection. Then
$$D_{2n}=\{e,r,\dots,r^{n-1},s,rs,\dots,r^{n-1}s\},\qquad r^n=e,\quad s^2=e,\quad srs^{-1}=r^{-1}.$$

:::

::: {#fig-dihedral-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \k in {0,...,3}{\node[small vertex] (q\k) at (45+90*\k:1.2) {\k};}
\draw (q0)--(q1)--(q2)--(q3)--(q0);
\draw[faint] (90:1.7)--(-90:1.7);
\draw[faint] (45:1.7)--(225:1.7);
\draw[->, hl] (20:0.45) arc (20:70:0.45);
\node[lab] at (0,-1.95) {$D_8$: rotation $r$ by $90^\circ$; two kinds of reflection axis};
\end{tikzpicture}
\end{center}
```

The square has $4$ rotations and $4$ reflections, so $|D_8|=8$.

:::

::: {#prp-dihedral-structure .proposition name="Elements of $D_{2n}$"}

Every element of $D_{2n}$ is uniquely $r^k$ or $r^ks$ with $0\le k<n$. The products are determined by $sr^k=r^{-k}s$.

:::

::: {.proof}

1. A symmetry of the $n$-gon is determined by where it sends two adjacent vertices; there are $n$ choices for the image of the first and $2$ for the second, giving at most $2n$ symmetries, and all $2n$ occur.

2. The $n$ symmetries preserving orientation are the rotations $r^k$; the others reverse orientation and, composed with $s$, become rotations, so they are $r^ks$.

3. From $srs^{-1}=r^{-1}$ we get $sr^ks^{-1}=(srs^{-1})^k=r^{-k}$, i.e. $sr^k=r^{-k}s$.

:::

::: {#exm-dihedral-d6 .example name="$D_6$ is the symmetric group $S_3$"}

The triangle's symmetries permute its $3$ vertices faithfully, and there are $6=3!$ of them, so $D_6\cong S_3$.

:::

The relations in @def-dihedral-group are all one needs: the group is *generated* by $r,s$ subject to them, which is why $D_{2n}$ is also written $\langle r,s\mid r^n=s^2=e,\ srs^{-1}=r^{-1}\rangle$.
