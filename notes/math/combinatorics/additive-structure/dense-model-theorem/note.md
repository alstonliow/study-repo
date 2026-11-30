---
title: "The Dense Model Theorem"
sources: [mit18225-9.4]
requires: [math/combinatorics/additive-structure/transference-principle, math/combinatorics/graph-limits-and-inequalities/cut-distance]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 9.4, in our own wording; proofs written out in steps. The generalization to k-APs (an exercise) is not included. -->

::: {#def-group-cut-norm .definition name="Cut norm on a finite abelian group"}

For $f:\Gamma\to\mathbb R$, $\|f\|_\square=\sup_{A,B\subseteq\Gamma}|\mathbb E_{x,y}f(x+y)1_A(x)1_B(y)|$, essentially the graphon cut norm of $(x,y)\mapsto f(x+y)$. It is equivalent to Fourier uniformity, $c\|\widehat f\|_\infty\le\|f\|_\square\le\|\widehat f\|_\infty$, as for quasirandom Cayley graphs. For $4$-APs a different norm is needed, with sets $A,B,C\subseteq\Gamma\times\Gamma$ in place of $A,B$ (the naive guess is not enough for the relative Szemerédi theorem), and for $k\ge4$ it is no longer equivalent to Fourier uniformity.

:::

::: {#thm-dense-model .theorem name="Dense model theorem"}

For every $\varepsilon>0$ there is $\delta>0$ such that for every finite abelian group $\Gamma$ and every $f,\nu:\Gamma\to[0,\infty)$ with $\|\nu-1\|_\square\le\delta$ and $f\le\nu$ pointwise, there is $g:\Gamma\to[0,1]$ with $\|f-g\|_\square\le\varepsilon$.

:::

::: {#cor-dense-model-sets .corollary name="Version for sets"}

If $A\subseteq S\subseteq\Gamma$, $p=|S|/|\Gamma|$ and $\|1_S-p\|_\square\le\delta p$, there is $g:\Gamma\to[0,1]$ with $\|1_A-pg\|_\square\le\varepsilon p$ (apply the theorem with $f=p^{-1}1_A$, $\nu=p^{-1}1_S$). One may replace $g$ by a random set $B$ including each $x$ independently with probability $g(x)$, with negligible loss for large $\Gamma$.

:::

::: {#rmk-linear-forms-cut-norm .remark name="Linear forms imply small cut norm"}

The $3$-linear forms condition implies $\|\nu-1\|_\square^4\le t(K_{2,2},\nu-1)$, small, by two applications of Cauchy–Schwarz (as in the strong linear forms lemma of the next note); so the hypothesis here is weaker.

:::

::: {#def-phi-convex-hull .definition name="The unit ball of the cut norm"}

Let $\Phi$ be the convex hull of the functions $1_A*1_B$ and $-1_A*1_B$, $A,B\subseteq\Gamma$. It is a centrally symmetric convex set, $\|f\|_\square=\sup_{\varphi\in\Phi}\langle f,\varphi\rangle$ with $\langle f,g\rangle=\mathbb E_xf(x)g(x)$, so $\|\cdot\|_\square$ is a norm. Its dual norm $\|\psi\|_\square^*=\sup_{\|f\|_\square\le1}\langle f,\psi\rangle=\inf\{r:r^{-1}\psi\in\Phi\}$ has $\Phi$ as unit ball, and $\langle f,\psi\rangle\le\|f\|_\square\|\psi\|_\square^*$.

:::

::: {#lem-phi-closed .lemma name="$\Phi$ is closed under pointwise multiplication"}

If $\varphi,\varphi'\in\Phi$ then $\varphi\varphi'\in\Phi$. Hence $\|\psi\psi'\|_\square^*\le\|\psi\|_\square^*\|\psi'\|_\square^*$ (submultiplicativity).

:::

::: {.proof}

1. For $A,B,C,D\subseteq\Gamma$, $(1_A*1_B)(x)(1_C*1_D)(x)=\mathbb E_{a+b=c+d=x}1_A(a)1_B(b)1_C(c)1_D(d)$. Writing $c=a+s$, $d=b-s$ this is $\mathbb E_s\bigl(1_{A\cap(C-s)}*1_{B\cap(D+s)}\bigr)(x)$, an average of functions $1_S*1_T$, so it lies in $\Phi$.

2. Bilinearity extends this to convex combinations and to the negatives. For the dual norm normalise $\|\psi\|^*=\|\psi'\|^*=1$, so $\psi,\psi'\in\Phi$ and $\psi\psi'\in\Phi$, i.e. $\|\psi\psi'\|^*\le1$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-dense-model"}

1. Assume $0<\varepsilon<\frac12$. It suffices to find $g:\Gamma\to[0,1+\varepsilon/2]$ with $\|f-g\|_\square\le\varepsilon/2$ (then replace $g$ by $\min\{g,1\}$). Suppose not: $f\notin K+K'$ where $K=\{g:\Gamma\to[0,1+\frac\varepsilon2]\}$ and $K'=\{g':\|g'\|_\square\le\frac\varepsilon2\}$, convex sets containing the origin.

2. By the separating hyperplane theorem there is $\psi:\Gamma\to\mathbb R$ with (a) $\langle f,\psi\rangle>1$ and (b) $\langle g+g',\psi\rangle\le1$ for all $g\in K$, $g'\in K'$.

3. Taking $g=(1+\frac\varepsilon2)1_{\psi\ge0}$, $g'=0$: $\langle1,\psi_+\rangle\le\frac1{1+\varepsilon/2}$ (where $\psi_+=\max\{\psi,0\}$). Taking $g=0$: $\frac\varepsilon2\|\psi\|_\square^*\le1$, so $\|\psi\|_\square^*\le\frac2\varepsilon$. Taking $g'=\pm\frac\varepsilon2|\Gamma|1_x$: $\|\psi\|_\infty\le\frac2\varepsilon$.

4. By Weierstrass choose a polynomial $P(t)=\sum_{i\le d}p_it^i$ with $|P(t)-\max\{t,0\}|\le\frac\varepsilon{20}$ for $|t|\le\frac2\varepsilon$, and put $R=\sum|p_i|(2/\varepsilon)^i$, a constant depending on $\varepsilon$. By the triangle inequality and submultiplicativity, $\|P\circ\psi\|_\square^*\le\sum|p_i|(\|\psi\|^*_\square)^i\le R$.

5. Take $\delta=\min\{\frac\varepsilon{20R},1\}$. Then $|\langle\nu-1,P\circ\psi\rangle|\le\|\nu-1\|_\square\|P\circ\psi\|_\square^*\le\delta R\le\frac\varepsilon{20}$, and $\|P\circ\psi-\psi_+\|_\infty\le\frac\varepsilon{20}$, so $\langle\nu,P\circ\psi\rangle\le\langle1,P\circ\psi\rangle+\frac\varepsilon{20}\le\langle1,\psi_+\rangle+\frac\varepsilon{10}\le\frac1{1+\varepsilon/2}+\frac\varepsilon{10}$.

6. Also $\|\nu\|_1\le1+\delta\le2$, so $\langle\nu,\psi_+-P\circ\psi\rangle\le\frac\varepsilon{10}$. Using $0\le f\le\nu$: $\langle f,\psi\rangle\le\langle f,\psi_+\rangle\le\langle\nu,\psi_+\rangle\le\frac1{1+\varepsilon/2}+\frac\varepsilon5\le1-\frac\varepsilon{10}$, contradicting (a). $\blacksquare$

:::

::: {#rmk-dense-model-history .remark name="History"}

Green–Tao originally proved a dense model theorem by an energy increment argument with Gowers norms. The short proof above is due to Gowers and independently Reingold–Trevisan–Tulsiani–Vadhan; using the cut norm instead of Gowers norms is due to Conlon–Fox–Zhao and Zhao.

:::

::: {#fig-dense-model-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\draw[regionA] (0,0) circle (1.2); \node[tick] at (0,0) {$K'$};
\draw[regionB] (2.4,0) rectangle (3.6,1.2); \node[tick] at (3,0.6) {$K$};
\node[hl dot] (f) at (4.8,0.9) {}; \node[tick] at (5.1,1.1) {$f$};
\draw[emph] (4.3,-0.5)--(4.3,1.7); \node[tick] at (4.3,-0.8) {separating hyperplane $\psi$};
\end{tikzpicture}
\end{center}
```

If $f$ were not in $K+K'$, a hyperplane would separate it; the Weierstrass approximation and submultiplicativity turn that into a contradiction.

:::
