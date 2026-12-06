---
title: "Limits and Continuity of Complex Functions"
sources: [mit1804-2]
requires: [math/complex-analysis/complex-numbers-and-functions/complex-functions-as-mappings]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 2 (sections 2.3, 2.4 and 2.11), in our own wording. The epsilon-delta language is the one of @sec-math-analysis-real-continuity-continuous-functions with the absolute value replaced by the modulus. -->

A derivative is a limit, so before differentiating we have to say what a limit of a function of a complex variable means. The definition is the familiar one, with distances measured by the modulus. The only new feature is that $z$ may approach a point from every direction in the plane, not just from the left and the right, and the limit must be the same in all of them.

::: {#def-open-disk .definition name="Open disk, deleted disk, open region"}
The *open disk* of radius $r>0$ about $z_0$ is $D_r(z_0)=\{z:|z-z_0|<r\}$. The *deleted disk* is $D_r(z_0)\setminus\{z_0\}$, that is $0<|z-z_0|<r$. A set $S\subseteq\mathbb C$ is *open* if every point of $S$ has a disk around it contained in $S$; a *region* is a nonempty open set that is connected, in the sense that any two of its points are joined by a path in the set.
:::

::: {#def-complex-limit .definition name="Limit of a function"}
Let $f$ be defined on a deleted disk about $z_0$. Then $\lim_{z\to z_0}f(z)=w_0$ means: for every $\varepsilon>0$ there is $\delta>0$ such that
$$
0<|z-z_0|<\delta \implies |f(z)-w_0|<\varepsilon.
$$
In words, $f(z)$ is as close to $w_0$ as we like whenever $z$ is close enough to $z_0$ and different from it, from whatever direction.
:::

::: {#def-complex-continuity .definition name="Continuity"}
$f$ is *continuous at $z_0$* if $f$ is defined at $z_0$ and $\lim_{z\to z_0}f(z)=f(z_0)$. It is continuous on a set if it is continuous at each point of the set.
:::

Because $|z|$ is the Euclidean norm of the point $(x,y)$, the limit of $f=u+iv$ is the limit of the pair $(u,v)$ in $\mathbb R^2$. So the algebra of limits and continuity is unchanged.

::: {#prp-limit-rules .proposition name="Rules for limits and continuity"}
If $\lim_{z\to z_0}f(z)=a$ and $\lim_{z\to z_0}g(z)=b$, then the limits of $f+g$, $fg$ and (for $b\ne0$) $f/g$ are $a+b$, $ab$ and $a/b$. A composite $g\circ f$ is continuous at $z_0$ if $f$ is continuous at $z_0$ and $g$ is continuous at $f(z_0)$. Polynomials, $e^z$ and rational functions (off their poles) are continuous.
:::

::: {.proof}
The proofs of the real case use only the triangle inequality $|x+y|\le|x|+|y|$ and the product rule $|xy|=|x||y|$ of the absolute value; the modulus satisfies both, so the same epsilon arguments apply word for word. Continuity of $z$ and constants is immediate, so the rules give polynomials; $e^z=e^x(\cos y+i\sin y)$ is continuous because its real and imaginary parts are.
:::

::: {#exm-limit-direction .example name="A limit that fails to exist"}
The function $f(z)=z/\bar z$ has no limit at $0$. Along the real axis, $z=x$, we get $f=x/x=1$. Along the imaginary axis, $z=iy$, we get $f=iy/(-iy)=-1$. Two directions give two values, so there is no limit. By contrast, $\lim_{z\to0}z\bar z=\lim|z|^2=0$ exists.
:::

::: {#exm-limit-epsilon .example name="An epsilon-delta computation"}
We show $\lim_{z\to 1+i}z^2=2i$. Write $z=(1+i)+h$. Then $z^2-2i=2(1+i)h+h^2$, so by the triangle inequality $|z^2-2i|\le2\sqrt2|h|+|h|^2$. If $|h|<\delta\le1$ this is less than $(2\sqrt2+1)\delta$. Given $\varepsilon$, take $\delta=\min(1,\varepsilon/(2\sqrt2+1))$.
:::
