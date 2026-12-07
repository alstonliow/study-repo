::: {.problem #prob-mit6441ps-2-q5 origin="external" source="mit6441ps-2-q5"}
(Combinatorial meaning of entropy)

1. Fix $n\ge1$ and $0\le k\le n$. Let $p=\frac kn$ and define $T_p\subset\{0,1\}^n$ to be the set of all binary sequences with $p$ fraction of ones. Show that if $k\in[1,n-1]$ then
$$\lvert T_p\rvert=\sqrt{\frac1{np(1-p)}}\,\exp\{nh(p)\}\,C(n,k)$$
where $C(n,k)$ is bounded by two universal constants $C_0\le C(n,k)\le C_1$, and $h(\cdot)$ is the binary entropy. Conclude that for all $0\le k\le n$ we have
$$\log\lvert T_p\rvert=nh(p)+O(\log n).$$
Hint: Stirling's approximation: $e^{\frac1{12n+1}}\le\frac{n!}{\sqrt{2\pi n}(n/e)^n}\le e^{\frac1{12n}}$, $n\ge1$.
2. Let $Q^n=\mathrm{Bern}(q)^n$ be iid Bernoulli distribution on $\{0,1\}^n$. Show that
$$\log Q^n[T_p]=-n\,d(p\,\|\,q)+O(\log n).$$
3. (optional) More generally, let $\mathcal X$ be a finite alphabet, $\hat P,Q$ distributions on $\mathcal X$, and $T_{\hat P}$ a set of all strings in $\mathcal X^n$ with composition $\hat P$. If $T_{\hat P}$ is non-empty (i.e. if $n\hat P(\cdot)$ is integral) then
$$\log\lvert T_{\hat P}\rvert=nH(\hat P)+O(\log n),\qquad\log Q^n[T_{\hat P}]=-nD(\hat P\,\|\,Q)+O(\log n)$$
and furthermore, both $O(\log n)$ terms can be bounded as $\lvert O(\log n)\rvert\le\lvert\mathcal X\rvert\log(n+1)$. (Hint: show that number of non-empty $T_{\hat P}$ is $\le(n+1)^{\lvert\mathcal X\rvert}$.)
:::
