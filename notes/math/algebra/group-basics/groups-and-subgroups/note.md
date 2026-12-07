---
title: "Groups and Subgroups"
sources: [camia-groups-1]
requires: []
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 1.1, in our own wording; proofs written out in steps. -->

Group theory studies symmetries: things one can do to an object so that it looks the same, where doing one thing after another is again such a thing.

::: {#def-group .definition name="Group"}

A *group* is a set $G$ with a binary operation $*\colon G\times G\to G$ such that

1. (identity) there is $e\in G$ with $a*e=e*a=a$ for all $a\in G$;
2. (inverses) for every $a\in G$ there is $a^{-1}\in G$ with $a*a^{-1}=a^{-1}*a=e$;
3. (associativity) $(a*b)*c=a*(b*c)$ for all $a,b,c\in G$.

The *order* $|G|$ is the number of elements; $G$ is *finite* if $|G|<\infty$.

:::

::: {#def-abelian-group .definition name="Abelian group"}

A group is *abelian* if $ab=ba$ for all $a,b\in G$. We usually write $ab$ for $a*b$, $a^n$ for the $n$-fold product, $a^0=e$ and $a^{-n}=(a^{-1})^n$.

:::

::: {#exm-groups-first-examples .example name="First examples"}

Abelian: $(\mathbb Z,+)$, $(\mathbb Q,+)$, $(\mathbb Z_n,+)$, $(\mathbb Q^{*},\times)$, $(\{\pm1\},\times)$. Non-abelian: the symmetries of an equilateral triangle, and $\mathrm{GL}_2(\mathbb R)$ under matrix multiplication.

:::

::: {#fig-groups-and-subgroups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \a/\n in {90/1,210/2,330/3}{\node[small vertex] (v\n) at (\a:1.1) {\n};}
\draw (v1)--(v2)--(v3)--(v1);
\draw[faint] (0,1.5) -- (0,-1.1);
\draw[->, hl] (50:0.5) arc (50:130:0.5);
\node[lab] at (0,-1.45) {rotation $r$ by $120^\circ$, reflection $s$ in the axis};
\end{tikzpicture}
\end{center}
```

The six symmetries of a triangle are $e,r,r^2,s,rs,r^2s$; composing $r$ then $s$ differs from $s$ then $r$, so the group is not abelian.

:::

::: {#prp-group-uniqueness .proposition name="Uniqueness of identity and inverses"}

In a group, the identity is unique, and each element has a unique inverse.

:::

::: {.proof}

1. If $e,e'$ are identities, then $ee'=e'$ (as $e$ is an identity) and $ee'=e$ (as $e'$ is an identity), so $e=e'$.

2. If $b$ and $a^{-1}$ both satisfy the inverse axiom for $a$, then
$$b=be=b(aa^{-1})=(ba)a^{-1}=ea^{-1}=a^{-1}.$$

:::

::: {#prp-inverse-rules .proposition name="Inverse rules"}

For $a,b$ in a group, $(a^{-1})^{-1}=a$ and $(ab)^{-1}=b^{-1}a^{-1}$.

:::

::: {.proof}

1. Both $a$ and $(a^{-1})^{-1}$ are inverses of $a^{-1}$, so they are equal.

2. $(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=aa^{-1}=e$, and similarly $(b^{-1}a^{-1})(ab)=e$; by uniqueness $b^{-1}a^{-1}=(ab)^{-1}$.

:::

::: {#def-subgroup .definition name="Subgroup"}

$H\subseteq G$ is a *subgroup*, written $H\le G$, if $H$ is a group under the operation of $G$. The subgroups $\{e\}$ and $G$ are *trivial*.

:::

::: {#prp-subgroup-criterion .proposition name="Subgroup criterion"}

For $H\subseteq G$, the following are equivalent:

1. $H\le G$;
2. $e\in H$, and $a,b\in H$ imply $ab\in H$ and $a^{-1}\in H$;
3. $H\ne\varnothing$, and $a,b\in H$ imply $ab^{-1}\in H$.

:::

::: {.proof}

1. (1)⇒(2): closure gives $ab\in H$. If $e_H$ is the identity of $H$, then $e_He_H=e_H$; multiplying by $e_H^{-1}$ (inverse in $G$) gives $e_H=e$, so $e\in H$, and inverses in $H$ are inverses in $G$ by uniqueness.

2. (2)⇒(3): $e\in H$ so $H\neq\varnothing$; for $a,b\in H$, $b^{-1}\in H$ and so $ab^{-1}\in H$.

3. (3)⇒(1): pick $a\in H$; then $e=aa^{-1}\in H$, $a^{-1}=ea^{-1}\in H$, and $ab=a(b^{-1})^{-1}\in H$. Associativity is inherited from $G$.

:::

::: {#prp-subgroups-of-z .proposition name="Subgroups of the integers"}

The subgroups of $(\mathbb Z,+)$ are exactly $n\mathbb Z$ for $n\ge 0$.

:::

::: {.proof}

1. Each $n\mathbb Z$ is a subgroup by @prp-subgroup-criterion (differences of multiples of $n$ are multiples of $n$).

2. Let $H\le\mathbb Z$ with $H\ne\{0\}$, and let $n$ be its smallest positive element (it contains $-a$ with $a\in H$, $a\neq 0$).

3. Every multiple of $n$ lies in $H$ by closure, so $n\mathbb Z\subseteq H$.

4. If $a\in H$, write $a=pn+q$ with $0\le q<n$. Then $q=a-pn\in H$ and $q<n$, so $q=0$ by minimality. Hence $H=n\mathbb Z$.

:::
