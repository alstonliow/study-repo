::: {.problem #prob-mit6441ps-1-q4 origin="external" source="mit6441ps-1-q4"}
(Information lost in erasures) Let $X,Y$ be a pair of random variables with $I(X;Y)<\infty$. Let $Z$ be obtained from $Y$ by passing the latter through an erasure channel, i.e., $X\to Y\to Z$ where
$$P_{Z\mid Y}(z\mid y)=\begin{cases}1-\delta,&z=y,\\ \delta,&z=\,?\end{cases}$$
where $?$ is a symbol not in the alphabet of $Y$. Find $I(X;Z)$.
:::

::: {.problem #prob-mit6441ps-3-q3 origin="external" source="mit6441ps-3-q3"}
(Divergence of order statistics) Given $x^n=(x_1,\dots,x_n)\in\mathbb R^n$, let $x_{(1)}\le\dots\le x_{(n)}$ denote the ordered entries. Let $P,Q$ be distributions on $\mathbb R$ and $P_{X^n}=P^n$, $Q_{X^n}=Q^n$.

1. Prove that
$$D\bigl(P_{X_{(1)},\dots,X_{(n)}}\,\|\,Q_{X_{(1)},\dots,X_{(n)}}\bigr)=nD(P\,\|\,Q).\tag{2}$$
2. Show that $D(\mathrm{Binom}(n,p)\,\|\,\mathrm{Binom}(n,q))=n\,d(p\,\|\,q)$.
:::
