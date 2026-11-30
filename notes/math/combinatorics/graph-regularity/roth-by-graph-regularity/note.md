---
title: "A Graph-Theoretic Proof of Roth's Theorem"
sources: [mit18225-2.4]
requires: [math/combinatorics/graph-regularity/triangle-removal-lemma, math/combinatorics/fourier-and-roth/progressions-and-szemeredi]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.4, in our own wording; proofs written out in steps. The arithmetic triangle removal lemma exercise of that section is a problem-set item (not added here). -->

::: {#def-three-ap .definition name="3-AP-free sets"}

A *$3$-term arithmetic progression* ($3$-AP) is a triple $x,x+y,x+2y$ with $y\ne0$. A set is *$3$-AP-free* if it contains none. Let $r_3(N)$ be the largest size of a $3$-AP-free subset of $[N]$.

:::

::: {#thm-roth-finitary .theorem name="Roth's theorem"}

Every $3$-AP-free subset $A\subseteq[N]$ has $|A|=o(N)$.

:::

::: {.proof}

1. Put $M=2N+1$. Then $A\subseteq\mathbb Z/M\mathbb Z$ is still $3$-AP-free (no wrap-around is possible), and $2$ is invertible modulo the odd number $M$.

2. Build a tripartite graph $G$ with parts $X,Y,Z$, each a copy of $\mathbb Z/M\mathbb Z$, and edges $x\sim y$ if $y-x\in A$; $y\sim z$ if $z-y\in A$; $x\sim z$ if $(z-x)/2\in A$.

3. A triple $(x,y,z)\in X\times Y\times Z$ is a triangle exactly when $y-x$, $(z-x)/2$, $z-y$ all lie in $A$. These three numbers $a,b,c$ satisfy $a+c=2b$ (as $z-x=(y-x)+(z-y)$), that is, they form a $3$-AP in the order $a,b,c$.

4. Since $A$ is $3$-AP-free, $a=b=c$. So every triangle is determined by $x$ and the common value, and every edge lies in exactly one triangle (the triangle through $(x,y)$ has $c=b=a=y-x$).

5. $G$ has $3M$ vertices and $3M|A|$ edges. By @cor-diamond-free, $3M|A|=o(M^2)$, so $|A|=o(N)$. $\blacksquare$

:::

::: {#fig-roth-by-graph-regularity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[small vertex] (x) at (0,1.6) {$x$};
  \node[small vertex] (y) at (-1.8,-0.6) {$y$};
  \node[small vertex] (z) at (1.8,-0.6) {$z$};
  \draw[hl] (x)--(y) node[midway,left,lab]{$y-x\in A$};
  \draw[hl] (y)--(z) node[midway,below,lab]{$z-y\in A$};
  \draw[hl] (x)--(z) node[midway,right,lab]{$\tfrac{z-x}2\in A$};
\end{tikzpicture}
\end{center}
```

The graph in the proof: a triangle encodes the progression $y-x,\ \tfrac{z-x}2,\ z-y$

:::

::: {#def-corner .definition name="Corners"}

A *corner* in $\mathbb Z^2$ is a set $\{(x,y),(x+d,y),(x,y+d)\}$ with $d\ne0$. Let $r_{\llcorner}(N)$ be the largest size of a corner-free subset of $[N]^2$.

:::

::: {#thm-corners .theorem name="Corners theorem"}

Every corner-free subset of $[N]^2$ has size $o(N^2)$. (Ajtai–Szemerédi; the proof below is Solymosi's.)

:::

::: {.proof}

1. *Allowing $d<0$ costs nothing.* Let $A\subseteq[N]^2$ be corner-free (for $d>0$). For $z\in\mathbb Z^2$ put $A_z=A\cap(z-A)$, the set of $a\in A$ with $z-a\in A$. Then $\sum_{z}|A_z|=|A|^2$ over $z\in[2N]^2$, so some $z$ has $|A_z|\ge|A|^2/(2N)^2$.

2. The set $A_z$ is symmetric under $a\mapsto z-a$. A corner with $d<0$ in $A_z$ is mapped to a corner with $d>0$ in $A_z\subseteq A$, so $A_z$ has no corner with $d\ne0$. It suffices to show $|A_z|=o(N^2)$. Write $A=A_z$.

3. Build a tripartite graph with $X=\{x_1,\dots,x_N\}$ (vertical lines $x=i$), $Y=\{y_1,\dots,y_N\}$ (horizontal lines $y=j$), $Z=\{z_1,\dots,z_{2N}\}$ (lines $x+y=k$). Join two lines if they meet in a point of $A$.

4. Three lines with slopes $\infty,0,-1$ form a triangle exactly when they pairwise meet in points of $A$. If they are not concurrent these three points form a corner with $d\ne0$. As $A$ has no such corner, the three lines pass through the same point of $A$.

5. Through each point of $A$ there is exactly one line of each direction, so every edge lies in exactly one triangle. By @cor-diamond-free, $3|A|=e(G)=o(N^2)$. $\blacksquare$

:::

::: {#prp-corners-imply-roth .proposition name="Corners imply Roth"}

$r_3(N)\,N\le r_{\llcorner}(2N)$. So the corners theorem implies @thm-roth-finitary.

:::

::: {.proof}

1. Let $A\subseteq[N]$ be $3$-AP-free of size $r_3(N)$ and put $B=\{(x,y)\in[2N]^2:x-y\in A\}$.

2. Each $a\in A$ gives at least $N$ pairs $(x,y)$ with $x-y=a$, so $|B|\ge N|A|$.

3. A corner $(x+d,y),(x,y),(x,y+d)$ in $B$ gives the $3$-AP $x-y-d,\ x-y,\ x-y+d$ in $A$ with common difference $d\ne0$, which is impossible. So $B$ is corner-free and $|B|\le r_{\llcorner}(2N)$. $\blacksquare$

:::

::: {#rmk-roth-by-graph-regularity-1 .remark name="Quantitative bounds"}

Both proofs use the regularity lemma, and so give only $|A|\le N/(\log^*N)^c$. Roth's original Fourier-analytic proof (in the fourier-and-roth branch) gives far better bounds, and the best known bounds, $N/(\log N)^{1+c}$ for $3$-APs (Bloom–Sisask, 2020) and $N^2/(\log\log N)^c$ for corners (Shkredov, 2006), also use Fourier analysis.

:::
