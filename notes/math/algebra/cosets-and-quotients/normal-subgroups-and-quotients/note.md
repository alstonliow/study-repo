---
title: "Normal Subgroups and Quotient Groups"
sources: [camia-groups-4]
requires: [math/algebra/cosets-and-quotients/lagrange-theorem]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Sections 4.1-4.2, in our own wording; proofs written out in steps. -->

Cosets of a subgroup can be multiplied exactly when left and right cosets agree; the resulting group of cosets is the quotient.

::: {#def-normal-subgroup .definition name="Normal subgroup"}

$N\le G$ is *normal*, written $N\trianglelefteq G$, if $gN=Ng$ for all $g\in G$. A group $G\ne\{e\}$ is *simple* if its only normal subgroups are $\{e\}$ and $G$.

:::

::: {#prp-normal-equivalences .proposition name="Equivalent forms of normality"}

For $N\le G$ the following are equivalent: (1) $N\trianglelefteq G$; (2) $gng^{-1}\in N$ for all $g\in G$, $n\in N$; (3) $gNg^{-1}=N$ for all $g\in G$. Moreover: kernels of homomorphisms are normal; subgroups of index $2$ are normal; subgroups of an abelian group are normal.

:::

::: {.proof}

1. (1)⇒(2): $gn\in gN=Ng$, so $gn=n'g$ for some $n'\in N$, i.e. $gng^{-1}=n'\in N$.

2. (2)⇒(3): $gNg^{-1}\subseteq N$, and applying this to $g^{-1}$ gives $g^{-1}Ng\subseteq N$, so $N\subseteq gNg^{-1}$.

3. (3)⇒(1): $gNg^{-1}=N$ gives $gN=Ng$.

4. Kernels: @prp-kernel-image-subgroups shows $aka^{-1}\in\ker f$.

5. Index $2$: the left cosets are $N$ and $G\setminus N$, and so are the right cosets; hence $gN=Ng$ for all $g$.

6. Abelian: $gn=ng$, so $gN=Ng$.

:::

::: {#thm-quotient-group .theorem name="Quotient group"}

If $N\trianglelefteq G$, the set $G/N$ of cosets with $(aN)(bN)=(ab)N$ is a group of order $|G|/|N|$ (for finite $G$), and $\pi\colon G\to G/N$, $g\mapsto gN$, is a surjective homomorphism with kernel $N$.

:::

::: {.proof}

1. Well defined: if $aN=a'N$ and $bN=b'N$, then $a'=an_1$, $b'=bn_2$ with $n_i\in N$, and $a'b'=an_1bn_2=ab\,(b^{-1}n_1b)\,n_2\in abN$, using $b^{-1}n_1b\in N$ by normality. So $a'b'N=abN$.

2. Axioms: associativity follows from that of $G$; the identity is $eN=N$; the inverse of $aN$ is $a^{-1}N$.

3. $\pi(ab)=abN=\pi(a)\pi(b)$ and $\pi$ is onto. $\pi(g)=N\iff g\in N$, so $\ker\pi=N$.

4. The order is $|G:N|=|G|/|N|$ by @thm-lagrange.

:::

::: {#fig-normal-subgroups-and-quotients-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,2}{
 \draw[regionA] (2.2*\i,0) rectangle (2.2*\i+1.8,1.0);
 \node[lab] at (2.2*\i+0.9,0.5) {\ifnum\i=0 $N$\else $g_{\i}N$\fi};
 \node[small vertex] (q\i) at (2.2*\i+0.9,-1.5) {\ifnum\i=0 $e$\else $\bar g_{\i}$\fi};
 \draw[->, emph] (2.2*\i+0.9,-0.05) -- (q\i);
}
\node[lab] at (7.4,0.5) {$G$}; \node[lab] at (7.4,-1.5) {$G/N$};
\end{tikzpicture}
\end{center}
```

Collapsing each coset of $N$ to a single point gives $G/N$; $N$ itself collapses to the identity.

:::

::: {#exm-quotient-examples .example name="Examples"}

1. $\mathbb Z/n\mathbb Z=\mathbb Z_n$.
2. $A_n\trianglelefteq S_n$ (index $2$) and $S_n/A_n\cong C_2$.
3. $\mathrm{SL}_n(F)\trianglelefteq\mathrm{GL}_n(F)$, the kernel of $\det$.
4. In $S_4$ the Klein four-group $V_4=\{e,(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}$ is normal and $S_4/V_4\cong S_3$ (@exm-normal-subgroups-s4).

:::

The subgroup $\langle(1\,2)\rangle\le S_3$ is not normal: conjugating by $(1\,3)$ gives $\langle(3\,2)\rangle\ne\langle(1\,2)\rangle$. Normality is a property of how $H$ sits inside $G$, not of $H$ alone.
