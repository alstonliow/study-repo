<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit18650f16-1-q1" status="draft"}
1. For $\varepsilon>0$ and $n>1/\varepsilon$, $|X_n|>\varepsilon$ only if $X_n=n$, so $\Pr(|X_n|>\varepsilon)=1/n^2\to0$: $X_n\to0$ in probability. But $E[X_n^2]=\frac1{n^2}\bigl(1-\frac1{n^2}\bigr)+n^2\cdot\frac1{n^2}\to1$, so $E[|X_n-0|^2]\not\to0$: no convergence in $L^2$ to $0$. Since an $L^2$ limit would also be a limit in probability (@prp-lp-convergence), and that limit is $0$, there is no $L^2$ limit at all.

2. a) $n\bar X_n=\sum_iX_i\sim\operatorname{Bin}(n,p)$.

   b) $E[(\bar X_n-p)^2]=\mathrm{Var}(\bar X_n)=\frac{p(1-p)}n\to0$, since $\bar X_n$ has mean $p$.

3. a) For $\varepsilon\in(0,1)$, $\Pr(|X_n|>\varepsilon)=\Pr(X_n\ge1)=1-e^{-1/n}\to0$.

   b) $nX_n$ takes values in $\{0,n,2n,\dots\}$, so for $\varepsilon\in(0,n)$, $\Pr(|nX_n|>\varepsilon)=\Pr(X_n\ge1)=1-e^{-1/n}\to0$ as well. (The limit is $0$ although $E[nX_n]=1$ for all $n$: convergence in probability does not control expectations.)
:::
