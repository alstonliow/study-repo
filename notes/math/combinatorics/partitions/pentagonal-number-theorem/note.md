---
title: "Euler's Pentagonal Number Theorem"
sources: [mit18212-20, mit18212-21]
requires: [math/combinatorics/partitions/integer-partitions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 20-21, in our own wording; proofs written out in steps (Franklin's involution, 1881). -->

::: {#thm-pentagonal .theorem name="Euler's pentagonal number theorem"}

$$
\prod_{i\ge1}(1-q^i)=\sum_{m=-\infty}^{\infty}(-1)^mq^{m(3m-1)/2}=1-q-q^2+q^5+q^7-q^{12}-q^{15}+q^{22}+q^{26}-\cdots
$$

The exponents $m(3m-1)/2$, $m\in\mathbb Z$, are the (generalized) pentagonal numbers $0,1,2,5,7,12,15,22,26,\dots$. Equivalently, if $p^{\rm even}_{\rm dist}(n)$ and $p^{\rm odd}_{\rm dist}(n)$ count the partitions of $n$ into distinct parts with an even, respectively odd, number of parts, then
$$
p^{\rm even}_{\rm dist}(n)-p^{\rm odd}_{\rm dist}(n)=\begin{cases}(-1)^m&n=m(3m-1)/2\text{ for some }m\in\mathbb Z,\\0&\text{otherwise.}\end{cases}
$$

:::

::: {.proof}

1. *Equivalence.* Expanding the product, each factor $(1-q^i)$ contributes $1$ or $-q^i$, so $\prod(1-q^i)=\sum_{\lambda\text{ distinct parts}}(-1)^{\#\text{parts}}q^{|\lambda|}$; this is the second form.

2. *Franklin's involution.* Let $\lambda=(\lambda_1>\dots>\lambda_s)$ have distinct parts. Let $a=\lambda_s$ be the smallest part and let $b$ be the largest number such that $\lambda_1,\dots,\lambda_b$ are consecutive integers ($\lambda_i=\lambda_1-i+1$ for $i\le b$).

3. *Case $a>b$* (and not exceptional, see step 5): subtract $1$ from each of $\lambda_1,\dots,\lambda_b$ and add a new part $b$. The result has distinct parts: $\lambda_b-1>\lambda_{b+1}$ because the run of consecutive parts ended at $b$, and $b<a$.

4. *Case $a\le b$* (and not exceptional): delete the last part $a$ and add $1$ to each of $\lambda_1,\dots,\lambda_a$. The result has distinct parts because $a\le b$ means those parts are inside the run.

5. *Exceptional cases.* Step 3 fails when $b=s$ (all parts consecutive) and $a=b+1$ (then $\lambda_s-1=b$ would coincide with the new part $b$), and step 4 fails when $a=b=s$ (there are only $s-1$ parts left to increase $a=s$ of them). So the exceptional partitions are the runs of $s$ consecutive integers ending at $s$ or at $s+1$: $\lambda=(2s-1,\dots,s)$ of size $s(3s-1)/2$ and $\lambda=(2s,\dots,s+1)$ of size $s(3s+1)/2$. Both have $s$ parts, and the two sizes are the generalized pentagonal numbers for $m=s$ and $m=-s$. Each pentagonal number $n=m(3m-1)/2$ ($m\ne0$) has exactly one exceptional partition, with $|m|$ parts, giving the sign $(-1)^m$; $n=0$ gives the empty partition.

6. *The map is an involution that changes the parity of the number of parts.* In case 3 the new smallest part is $b$ and the new run has length $b$ or $b+1$, in both cases at least $b$, so step 4 applies and undoes the move; conversely after step 4 the new run has length exactly $a$ and the new smallest part exceeds $a$, so step 3 applies and undoes it. Each move changes the number of parts by $\pm1$.

7. So all non-exceptional partitions cancel in pairs in $\sum(-1)^{\#\text{parts}}q^{|\lambda|}$, leaving the exceptional ones. $\blacksquare$

:::

::: {#fig-pentagonal-number-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.40) rectangle (0.40,0.00);
\draw[cell frame] (0.40,-0.40) rectangle (0.80,0.00);
\draw[cell frame] (0.80,-0.40) rectangle (1.20,0.00);
\draw[cell frame] (1.20,-0.40) rectangle (1.60,0.00);
\draw[cell frame] (1.60,-0.40) rectangle (2.00,0.00);
\draw[cell frame] (2.00,-0.40) rectangle (2.40,0.00);
\draw[hl cell] (2.40,-0.40) rectangle (2.80,0.00);
\draw[cell frame] (0.00,-0.80) rectangle (0.40,-0.40);
\draw[cell frame] (0.40,-0.80) rectangle (0.80,-0.40);
\draw[cell frame] (0.80,-0.80) rectangle (1.20,-0.40);
\draw[cell frame] (1.20,-0.80) rectangle (1.60,-0.40);
\draw[cell frame] (1.60,-0.80) rectangle (2.00,-0.40);
\draw[hl cell] (2.00,-0.80) rectangle (2.40,-0.40);
\draw[hl cell] (0.00,-1.20) rectangle (0.40,-0.80);
\draw[hl cell] (0.40,-1.20) rectangle (0.80,-0.80);
\draw[hl cell] (0.80,-1.20) rectangle (1.20,-0.80);
\draw[cell frame] (4.00,-0.40) rectangle (4.40,0.00);
\draw[cell frame] (4.40,-0.40) rectangle (4.80,0.00);
\draw[cell frame] (4.80,-0.40) rectangle (5.20,0.00);
\draw[cell frame] (5.20,-0.40) rectangle (5.60,0.00);
\draw[cell frame] (5.60,-0.40) rectangle (6.00,0.00);
\draw[cell frame] (6.00,-0.40) rectangle (6.40,0.00);
\draw[cell frame] (4.00,-0.80) rectangle (4.40,-0.40);
\draw[cell frame] (4.40,-0.80) rectangle (4.80,-0.40);
\draw[cell frame] (4.80,-0.80) rectangle (5.20,-0.40);
\draw[cell frame] (5.20,-0.80) rectangle (5.60,-0.40);
\draw[cell frame] (5.60,-0.80) rectangle (6.00,-0.40);
\draw[cell frame] (4.00,-1.20) rectangle (4.40,-0.80);
\draw[cell frame] (4.40,-1.20) rectangle (4.80,-0.80);
\draw[cell frame] (4.80,-1.20) rectangle (5.20,-0.80);
\draw[hl cell] (4.00,-1.60) rectangle (4.40,-1.20);
\draw[hl cell] (4.40,-1.60) rectangle (4.80,-1.20);
\node[lab,tick] at (1.4,-1.8) {$\lambda=(7,6,3)$: $a=3>b=2$}; \node[lab,tick] at (5.2,-2.1) {$\sigma(\lambda)=(6,5,3,2)$};
\draw[->] (3.0,-0.8) -- (3.8,-0.8);
\end{tikzpicture}
\end{center}
```

Franklin's involution on $\lambda=(7,6,3)$: the last row $A$ has $a=3$ boxes and the diagonal $B$ along the end of the first rows has $b=2$ boxes. Since $a>b$ the diagonal is removed and becomes a new last row of $2$ boxes, giving $(6,5,3,2)$, one more part.

:::

::: {#exm-pentagonal-small .example name="Small cases"}

For $n=5$ ($m=2$): the distinct partitions $5$, $4+1$, $3+2$ give $2-1=1=(-1)^2$; the exceptional one is $3+2$ (a run of $s=2$ consecutive integers ending at $s$). For $n=7$ ($m=-2$): $7$, $6+1$, $5+2$, $4+3$, $4+2+1$ give $3-2=1$, and the exceptional one is $4+3$. For $n=4$ (not pentagonal): $4$ and $3+1$ give $1-1=0$, and $\sigma$ pairs them.

:::

::: {#rmk-pentagonal-recurrence .remark name="A recurrence for p(n)"}

Multiplying $\sum p(n)q^n$ by $\prod(1-q^i)$ gives $1$, hence $p(n)=p(n-1)+p(n-2)-p(n-5)-p(n-7)+p(n-12)+\cdots$.

:::
