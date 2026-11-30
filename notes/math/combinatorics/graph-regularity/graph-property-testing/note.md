---
title: "Graph Property Testing"
sources: [mit18225-2.9]
requires: [math/combinatorics/graph-regularity/induced-graph-removal]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.9, in our own wording; proofs written out in steps. -->

::: {#def-property-testing .definition name="Graph properties and farness"}

A *graph property* $\mathcal P$ is a set of isomorphism classes of graphs. An $n$-vertex graph $G$ is *$\varepsilon$-far from $\mathcal P$* if one cannot make $G$ satisfy $\mathcal P$ by adding or deleting $\varepsilon n^2$ edges. A property is *hereditary* if it is closed under taking induced subgraphs (examples: $H$-free, induced $H$-free, planar, $3$-colourable, perfect).

:::

::: {#thm-triangle-testable .theorem name="Triangle-freeness is testable"}

For every $\varepsilon>0$ there is $K=K(\varepsilon)$ such that the following algorithm works. *Input:* a graph $G$. *Algorithm:* sample $K$ vertices uniformly at random without replacement (if $G$ has fewer than $K$ vertices take all of them); if the sampled vertices contain no triangle, output "triangle-free", otherwise output "$\varepsilon$-far". *Guarantees:* (a) if $G$ is triangle-free the output is always "triangle-free"; (b) if $G$ is $\varepsilon$-far from triangle-free then with probability at least $0.99$ the output is "$\varepsilon$-far". Nothing is promised for graphs that are neither.

:::

::: {.proof}

1. (a) is clear: a triangle among the sampled vertices is a triangle in $G$.

2. For (b), let $G$ be $\varepsilon$-far from triangle-free. If $G$ had fewer than $\delta n^3$ triangles with $\delta=\delta(\varepsilon)$ from @thm-triangle-removal, it could be made triangle-free by removing fewer than $\varepsilon n^2$ edges; so $G$ has at least $\delta n^3$ triangles.

3. Three uniformly random vertices form a triangle with probability at least $\delta$. In $K/3$ independent trials, the probability of seeing a triangle is at least $1-(1-\delta)^{K/3}\ge0.99$ once $K\ge3\log(100)/\delta$.

4. Sampling $K$ distinct vertices instead of independent triples changes little: couple the two processes by adding further random vertices to the independent trials until $K$ distinct vertices are present; seeing a triangle among a subset implies seeing one among the superset. $\blacksquare$

:::

::: {#rmk-one-sided .remark name="One-sided testers"}

The algorithm above is a *one-sided* tester: it never errs on graphs with the property. For one-sided testers the constant $0.99$ is immaterial: repeating $m$ times improves a success probability $\delta$ to $1-(1-\delta)^m$.

:::

::: {#thm-hereditary-testable .theorem name="Every hereditary property is testable"}

For every hereditary graph property $\mathcal P$ and $\varepsilon>0$ there is $K=K(\mathcal P,\varepsilon)$ such that: sample $K$ vertices uniformly at random without replacement and let $H$ be the induced subgraph on them; output "satisfies $\mathcal P$" if $H\in\mathcal P$ and "$\varepsilon$-far" otherwise. If $G\in\mathcal P$ the answer is always correct, and if $G$ is $\varepsilon$-far from $\mathcal P$ the answer is "$\varepsilon$-far" with probability at least $0.99$.

:::

::: {.proof}

1. If $G\in\mathcal P$ then every induced subgraph is in $\mathcal P$ (hereditary), so the answer is correct.

2. Let $\mathcal H=\{H:H\notin\mathcal P\}$. Then $\mathcal P$ is exactly the set of induced $\mathcal H$-free graphs (a graph is in $\mathcal P$ iff all its induced subgraphs are, iff it has no induced member of $\mathcal H$).

3. Suppose $G$ is $\varepsilon$-far from $\mathcal P$. By @thm-infinite-removal there are $h_0,\delta>0$ such that $G$ has at least $\delta n^{v(H)}$ induced copies of some $H\in\mathcal H$ with $v(H)\le h_0$ (otherwise $G$ could be made induced $\mathcal H$-free by fewer than $\varepsilon n^2$ changes).

4. So a random sample of $h_0$ vertices exhibits an induced subgraph not in $\mathcal P$ with probability at least $\delta'=\delta'(\delta,h_0)>0$. With $K/h_0$ independent trials, the probability of failing is at most $(1-\delta')^{K/h_0}\le0.01$ for $K$ large; sampling without replacement is handled as in the previous proof. $\blacksquare$

:::

::: {#fig-graph-property-testing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \draw[regionA] (0,0) ellipse (1.8 and 1.3);
  \node[dot] (a) at (-0.8,0.5) {}; \node[dot] (b) at (0.7,0.7) {}; \node[dot] (c) at (0.2,-0.6) {};
  \draw[hl] (a)--(b)--(c)--(a);
  \node[lab] at (0,-1.7) {large graph $G$};
  \draw[->] (2.1,0) -- (3.2,0) node[midway,above,lab]{sample};
  \node[small vertex] (s1) at (4.0,0.5) {}; \node[small vertex] (s2) at (5.0,0.5) {}; \node[small vertex] (s3) at (4.5,-0.4) {};
  \draw[hl] (s1)--(s2)--(s3)--(s1);
  \node[lab] at (4.5,-1.2) {$K$ random vertices};
\end{tikzpicture}
\end{center}
```

If $G$ is far from triangle-free it has many triangles, so a constant-size random sample is likely to contain one

:::
