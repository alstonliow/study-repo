::: {.problem #prob-mit18226f22-9-q1 origin="external" source="mit18226f22-9-q1"}
*Submodularity.* Prove that $H(X,Y,Z)+H(X)\le H(X,Y)+H(X,Z)$.
:::

::: {.problem #prob-mit18226f22-9-q2 origin="external" source="mit18226f22-9-q2"}
Let $\mathcal F$ be a collection of subsets of $[n]$. Let $p_i$ denote the fraction of $\mathcal F$ that contains $i$. Prove that
$$|\mathcal F|\le\prod_{i=1}^np_i^{-p_i}(1-p_i)^{-(1-p_i)}.$$
:::

::: {.problem #prob-mit18226f22-9-q3 origin="external" source="mit18226f22-9-q3"}
*Uniquely decodable codes.* Let $[r]^*$ denote the set of all finite strings of elements in $[r]$. Let $A$ be a finite subset of $[r]^*$ and suppose no two distinct concatenations of sequences in $A$ can produce the same string. Let $|a|$ denote the length of $a\in A$. Prove that
$$\sum_{a\in A}r^{-|a|}\le1.$$
:::

::: {.problem #prob-mit18226f22-9-q6 origin="external" source="mit18226f22-9-q6"}
*Triangles versus vees in a directed graph.* Let $V$ be a finite set, $E\subseteq V\times V$, and
$$\triangle=\bigl|\{(x,y,z)\in V^3:(x,y),(y,z),(z,x)\in E\}\bigr|$$
(i.e., cyclic triangles; note the direction of edges) and
$$\wedge=\bigl|\{(x,y,z)\in V^3:(x,y),(x,z)\in E\}\bigr|.$$
Prove that $\triangle\le\wedge$.
:::

::: {.problem #prob-mit18226f22-9-q7 origin="external" source="mit18226f22-9-q7"}
*Box theorem.* Prove that for every compact set $A\subseteq\mathbb R^d$, there exists an axis-aligned box $B\subseteq\mathbb R^d$ with
$$\operatorname{vol}A=\operatorname{vol}B\qquad\text{and}\qquad\operatorname{vol}\pi_I(A)\ge\operatorname{vol}\pi_I(B)\quad\text{for all }I\subseteq[n].$$
Here $\pi_I$ denotes the orthogonal projection onto the $I$-coordinate subspace.

(For the purpose of the homework, you only need to establish the case when $A$ is a union of grid cubes. It is optional to give the limiting argument for compact $A$.)
:::

::: {.problem #prob-mit18226f22-9-q8 origin="external" source="mit18226f22-9-q8"}
Let $\mathcal G$ be a family of graphs on vertices labeled by $[2n]$ such that the intersection of every pair of graphs in $\mathcal G$ contains a perfect matching. Prove that $|\mathcal G|\le2^{\binom{2n}2-n}$.
:::

::: {.problem #prob-mit18226f22-9-q9 origin="external" source="mit18226f22-9-q9"}
*Loomis–Whitney for sumsets.* Let $A,B,C$ be finite subsets of some abelian group. Writing $A+B:=\{a+b:a\in A,b\in B\}$, etc., prove that
$$|A+B+C|^2\le|A+B|\,|A+C|\,|B+C|.$$
:::

::: {.problem #prob-mit18226f22-9-q10 origin="external" source="mit18226f22-9-q10"}
*Shearer for sums.* Let $X,Y,Z$ be independent random integers. Prove that
$$2H(X+Y+Z)\le H(X+Y)+H(X+Z)+H(Y+Z).$$
:::

::: {.problem #prob-mit6441ps-1-q5 origin="external" source="mit6441ps-1-q5"}
1. Someone arranged a set of $n$ points in $\mathbb R^3$ in such a way that any of its projections on $xy$, $xz$ and $yz$-planes has cardinality $m$. Obviosly, $m\le n$. Show that also
$$n\le m^{3/2}.\tag{1}$$
(Hint: Han's inequality)
2. Show that when $\sqrt m$ is integer there exists a configuration achieving (1) with equality.
3. More generally, prove Shearer's lemma: For $n$ points in $\mathbb R^3$ let $m_1,m_2,m_3$ denote the number of distinct points projected onto the $xy$, $xz$ and $yz$-plane, respectively. Then:
$$n\le\sqrt{m_1m_2m_3}.\tag{2}$$

Comments: This is an example of an information-theoretic proof of a combinatorial result.
:::
