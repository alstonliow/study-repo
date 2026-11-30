---
title: "Schur's Theorem"
sources: [mit18225-0.1]
requires: [math/combinatorics/extremal-graph-theory/ramsey-numbers, math/discrete/number-theory/primitive-roots]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 0.1, in our own wording; proofs written out in steps. The application to Fermat's equation uses cyclicity of (Z/pZ)^x (math/discrete/number-theory/primitive-roots). -->

::: {#thm-schur .theorem name="Schur's theorem"}

For every $r\ge1$ there is $N=N(r)$ such that for every colouring $\varphi:[N]\to[r]$ there are $x,y,z\in[N]$ with
$$
x+y=z,\qquad \varphi(x)=\varphi(y)=\varphi(z).
$$
Here $[N]=\{1,\dots,N\}$ and $x=y$ is allowed.

:::

::: {.proof}

1. Let $N=R_r(3)-1$, which exists by @thm-multicolour-triangle-ramsey. Given $\varphi:[N]\to[r]$, colour the edge $\{i,j\}$, $i<j$, of the complete graph on $\{1,\dots,N+1\}$ with the colour $\varphi(j-i)$.

2. There are $N+1=R_r(3)$ vertices, so there is a monochromatic triangle $i<j<k$: $\varphi(j-i)=\varphi(k-j)=\varphi(k-i)$.

3. Put $x=j-i$, $y=k-j$, $z=k-i$. Then $x+y=z$ and all three have the same colour. $\blacksquare$

:::

::: {#fig-schur-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[small vertex] (i) at (0,0) {$i$};
  \node[small vertex] (j) at (2.4,0) {$j$};
  \node[small vertex] (k) at (4.8,0) {$k$};
  \draw[hl] (i)--(j) node[midway,below,lab]{$\varphi(j-i)$};
  \draw[hl] (j)--(k) node[midway,below,lab]{$\varphi(k-j)$};
  \draw[hl] (i) to[bend left=35] node[above,lab]{$\varphi(k-i)$} (k);
\end{tikzpicture}
\end{center}
```

A monochromatic triangle $i<j<k$ gives the solution $(j-i)+(k-j)=k-i$

:::

::: {#prp-schur-infinitary .proposition name="Infinitary version"}

The following are equivalent: (a) $N(r)$ exists for every $r$; (b) for every colouring of $\mathbb Z_{>0}$ with finitely many colours there is a monochromatic solution of $x+y=z$.

:::

::: {.proof}

1. (a) implies (b): restrict a colouring of $\mathbb Z_{>0}$ with $r$ colours to $[N(r)]$.

2. (b) implies (a): suppose (a) fails for some $r$. Then for every $M$ there is a colouring $\varphi_M:[M]\to[r]$ with no monochromatic solution.

3. Choose a subsequence of $(\varphi_M)$ along which $\varphi_M(1)$ is constant (possible since there are finitely many values), then a further subsequence along which $\varphi_M(2)$ is constant, and so on.

4. The diagonal subsequence defines a colouring $\varphi:\mathbb Z_{>0}\to[r]$ such that every finite set of values is a restriction of some $\varphi_M$. A monochromatic solution $x+y=z$ of $\varphi$ would already be one of such a $\varphi_M$, a contradiction. $\blacksquare$

:::

::: {#thm-schur-lower-bound .theorem name="Schur's lower bound"}

Let $S(r)$ be the largest $M$ such that $[M]$ has an $r$-colouring without a monochromatic solution of $x+y=z$; thus $N(r)=S(r)+1$. Then $S(r)\ge 3S(r-1)+1$, and hence $S(r)\ge(3^r-1)/2$ and $N(r)\ge(3^r+1)/2$.

:::

::: {.proof}

1. Let $M=S(r-1)$ and let $\varphi$ be an $(r-1)$-colouring of $[M]$ without a monochromatic solution. Define a colouring $\psi$ of $[3M+1]$ with colours $1,\dots,r$: $\psi(x)=\varphi(x)$ for $x\le M$; $\psi(x)=r$ for $M<x\le 2M+1$; $\psi(x)=\varphi(x-2M-1)$ for $2M+1<x\le3M+1$.

2. Colour $r$ has no solution: if $x,y\in[M+1,2M+1]$, then $x+y\ge2M+2$ is outside the interval.

3. Let $x+y=z$ with all three of the same colour $c\le r-1$. At most one of $x,y$ can be $>2M+1$, since otherwise $z>3M+1$. If $x,y\le M$ then $z\le 2M$ and $\psi(z)\ne r$, so $z\le M$ and $\varphi$ has a monochromatic solution, a contradiction.

4. If $y>2M+1$ and $x\le M$, then $z=x+y>2M+1$ is in the top block, and with $y'=y-2M-1$, $z'=z-2M-1=x+y'$ we get a monochromatic solution $x+y'=z'$ of $\varphi$ in $[M]$. The case of $x$ large is symmetric.

5. Hence $S(r)\ge3S(r-1)+1$. With $S(1)=1$ (colour $[1]$ with one colour: $1+1=2\notin[1]$) induction gives $S(r)\ge(3^r-1)/2$. $\blacksquare$

:::

::: {#exm-schur-small-values .example name="Small Schur numbers"}

By exhaustive search $S(1),S(2),S(3)=1,4,13$ (so $N(r)=2,5,14$). The colouring $\{1,4\}$ red, $\{2,3\}$ blue of $[4]$ has no monochromatic solution, and every $2$-colouring of $[5]$ has one. For $r=2$ the construction of @thm-schur-lower-bound gives $3\cdot1+1=4$, which is sharp; for $r=3$ it gives $13$, also sharp.

:::

::: {#fig-schur-theorem-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \x/\h in {1/1,2/0,3/0,4/1} {
    \ifnum\h=1 \draw[hl cell] (\x*0.7,0) rectangle (\x*0.7+0.7,0.7);
    \else \draw[cell frame] (\x*0.7,0) rectangle (\x*0.7+0.7,0.7); \fi
    \node[lab] at (\x*0.7+0.35,0.35) {\x};
  }
  \end{tikzpicture}
\end{center}
```

The colouring of $[4]$ with no monochromatic solution; shaded cells are one colour, unshaded the other

:::

::: {#thm-fermat-mod-p .theorem name="Fermat's equation modulo primes"}

Let $n\ge1$. For every sufficiently large prime $p$ there are $X,Y,Z\in\{1,\dots,p-1\}$ with
$$
X^n+Y^n\equiv Z^n\pmod p.
$$

:::

::: {.proof}

1. The group $(\mathbb Z/p\mathbb Z)^\times$ is cyclic of order $p-1$, so the subgroup $H$ of $n$-th powers has index $\gcd(n,p-1)\le n$.

2. The cosets of $H$ partition $\{1,\dots,p-1\}$ into at most $n$ classes. Regard the classes as colours.

3. By @thm-schur, if $p-1\ge N(n)$ there are integers $x,y,z\in[p-1]$ in the same coset $aH$ with $x+y=z$.

4. Write $x\equiv aX^n$, $y\equiv aY^n$, $z\equiv aZ^n$ with $X,Y,Z$ invertible. Then $aX^n+aY^n\equiv aZ^n$, and since $a$ is invertible, $X^n+Y^n\equiv Z^n\pmod p$. $\blacksquare$

:::
