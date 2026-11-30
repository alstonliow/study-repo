---
title: "Cycles and Records"
sources: [mit18212-9, mit18212-10]
requires: [math/combinatorics/permutations-and-statistics/permutations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 9-10, in our own wording; proofs written out in steps. -->

::: {#def-cycle-count .definition name="Number of cycles; records"}

$\operatorname{cyc}(w)$ is the number of cycles of $w\in S_n$, counting fixed points. A *record* (left-to-right maximum) of $w$ is an entry $w_i$ larger than every entry to its left; $\operatorname{rec}(w)$ is the number of records.

:::

::: {#exm-cycles-records .example name="Cycles and records"}

$w=(2,5,7,3,1,6,8,4)=(1\,2\,5)(3\,7\,8\,4)(6)$ has $\operatorname{cyc}(w)=3$. Its records are $2,5,7,8$, so $\operatorname{rec}(w)=4$.

:::

::: {#thm-cycle-generating-function .theorem name="Generating function of cycles"}

$$
\sum_{w\in S_n}x^{\operatorname{cyc}(w)}=x(x+1)(x+2)\cdots(x+n-1).
$$

:::

::: {.proof}

1. Induct on $n$. Every $w\in S_n$ comes uniquely from some $u\in S_{n-1}$ by inserting $n$ into the cycle notation of $u$.

2. Either $n$ is a fixed point $(n)$: this adds one cycle (factor $x$). Or $n$ is written right after one of the $n-1$ elements $j$, meaning $w(j)=n$ and $w(n)=u(j)$: this keeps the number of cycles ($n-1$ choices).

3. So the generating function is multiplied by $x+(n-1)$. $\blacksquare$

:::

::: {#thm-cycles-records .theorem name="Cycles and records are equidistributed"}

There is a bijection $w\mapsto\tilde w$ of $S_n$ with $\operatorname{rec}(\tilde w)=\operatorname{cyc}(w)$. Hence the two statistics are equidistributed.

:::

::: {.proof}

1. Write $w$ in cycle notation with each cycle starting at its largest element and the cycles listed by increasing largest element: $w=(a_1\cdots)(a_2\cdots)\cdots$ with $a_1<a_2<\cdots$.

2. Erase the parentheses and read the result as a one-line notation $\tilde w$.

3. The first entries $a_1<a_2<\cdots$ of the cycles are records of $\tilde w$: each exceeds everything before it, since earlier cycles have smaller maxima. No other entry is a record: it is smaller than the first entry of its own cycle.

4. So $\operatorname{rec}(\tilde w)$ equals the number of cycles. The map is invertible: given $\tilde w$, start a new cycle at every record. $\blacksquare$

:::

::: {#exm-fundamental-bijection .example name="The bijection on an example"}

$w=(1\,2\,5)(3\,7\,8\,4)(6)$ is rewritten as $(5\,1\,2)(6)(8\,4\,3\,7)$, so $\tilde w=(5,1,2,6,8,4,3,7)$ with records $5,6,8$, three of them.

:::

::: {#fig-cycles-and-records-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.000,0.000) rectangle (0.600,0.600);
\node[lab] at (0.300,0.300) {$5$};
\draw[cell frame] (0.600,0.000) rectangle (1.200,0.600);
\node[lab] at (0.900,0.300) {$1$};
\draw[cell frame] (1.200,0.000) rectangle (1.800,0.600);
\node[lab] at (1.500,0.300) {$2$};
\draw[hl cell] (1.800,0.000) rectangle (2.400,0.600);
\node[lab] at (2.100,0.300) {$6$};
\draw[hl cell] (2.400,0.000) rectangle (3.000,0.600);
\node[lab] at (2.700,0.300) {$8$};
\draw[cell frame] (3.000,0.000) rectangle (3.600,0.600);
\node[lab] at (3.300,0.300) {$4$};
\draw[cell frame] (3.600,0.000) rectangle (4.200,0.600);
\node[lab] at (3.900,0.300) {$3$};
\draw[cell frame] (4.200,0.000) rectangle (4.800,0.600);
\node[lab] at (4.500,0.300) {$7$};
\node[lab,tick] at (0.9,-0.4) {$(5\,1\,2)$}; \node[lab,tick] at (2.1,-0.4) {$(6)$}; \node[lab,tick] at (3.9,-0.4) {$(8\,4\,3\,7)$};
\end{tikzpicture}
\end{center}
```

The one-line permutation $\tilde w=(5,1,2,6,8,4,3,7)$ obtained from the normal form of $w$. The records (highlighted) are exactly the first entries of the three cycles written underneath.

:::
