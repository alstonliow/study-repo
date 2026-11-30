---
title: "The Ruzsa Triangle Inequality"
sources: [mit18225-7.2]
requires: [math/combinatorics/additive-structure/small-doubling-and-freiman]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.2, in our own wording; proofs written out in steps. -->

::: {#thm-ruzsa-triangle .theorem name="Ruzsa triangle inequality"}

For finite subsets $A,B,C$ of an abelian group, $|A||B-C|\le|A-B||A-C|$.

:::

::: {.proof}

1. For each $d\in B-C$ fix $b(d)\in B$, $c(d)\in C$ with $d=b(d)-c(d)$.

2. Define $\phi:A\times(B-C)\to(A-B)\times(A-C)$, $\phi(a,d)=(a-b(d),a-c(d))$.

3. $\phi$ is injective: from $(x,y)=\phi(a,d)$ recover $d=y-x$ and then $a=x+b(d)$. So $|A||B-C|\le|A-B||A-C|$. $\blacksquare$

:::

::: {#rmk-ruzsa-triangle-variants .remark name="Variants and the name"}

Replacing $B$ and/or $C$ by $-B$, $-C$ gives $|A||B+C|\le|A+B||A-C|$, $|A||B+C|\le|A-B||A+C|$ and $|A||B-C|\le|A+B||A+C|$. The inequality with plus signs only, $|A||B+C|\le|A+B||A+C|$, cannot be obtained this way; it is proved in the note on Plünnecke's inequality. With the *Ruzsa distance* $\rho(A,B)=\log\frac{|A-B|}{\sqrt{|A||B|}}$ the theorem reads $\rho(B,C)\le\rho(A,B)+\rho(A,C)$; $\rho$ is not a metric since $\rho(A,A)\ne0$ in general. If $|2A-2A|\le K|A|$ then $|mA-mA|\le K^{m-1}|A|$ for $m\ge2$ (an exercise in the lectures).

:::

::: {#fig-ruzsa-triangle-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (b) at (0,0) {$B$}; \node[box] (c) at (4,0) {$C$}; \node[box] (a) at (2,1.8) {$A$};
\draw[<->,emph] (a)--(b) node[midway,left,tick] {$|A-B|$};
\draw[<->,emph] (a)--(c) node[midway,right,tick] {$|A-C|$};
\draw[<->,emph] (b)--(c) node[midway,below,tick] {$|B-C|$};
\end{tikzpicture}
\end{center}
```

Ruzsa distance behaves like a triangle inequality: the side $B$–$C$ is bounded by the other two.

:::
