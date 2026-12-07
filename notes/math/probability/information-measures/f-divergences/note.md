---
title: "f-Divergences"
sources: [mit6441-1, mit6441-4]
requires: [math/probability/information-measures/data-processing-inequality]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 1 (Section 1.2) and Lecture 4 (Sections 4.1 to 4.3), in our own wording, for finite alphabets; proofs written out in steps. -->

KL divergence, total variation, $\chi^2$ and Hellinger distance each compare two distributions and each obeys data processing. They are all instances of one construction, which explains why they share their properties and lets inequalities between them be proved once.

::: {#def-f-divergence .definition name="f-divergence"}

Let $f:(0,\infty)\to\mathbb R$ be convex with $f(1)=0$. For distributions $P,Q$ on a finite set with $Q(x)>0$ for all $x$,
$$D_f(P\,\|\,Q)=\sum_xQ(x)\,f\Bigl(\frac{P(x)}{Q(x)}\Bigr)=E_Q\Bigl[f\Bigl(\frac{dP}{dQ}\Bigr)\Bigr].$$

:::

| $f(t)$ | $D_f(P\,\|\,Q)$ |
|---|---|
| $t\log t$ | KL divergence $D(P\,\|\,Q)$ |
| $\frac12\lvert t-1\rvert$ | total variation $\operatorname{TV}(P,Q)$ |
| $(t-1)^2$ | $\chi^2(P\,\|\,Q)=\sum_x\frac{(P-Q)^2}{Q}$ |
| $(\sqrt t-1)^2$ | squared Hellinger distance $H^2(P,Q)=\sum_x(\sqrt P-\sqrt Q)^2$ |

::: {#fig-f-divergences-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (0,0) -- (2.4,0) node[lab, right] {$t$};
\draw[->] (0,-0.5) -- (0,1.8);
\draw[emph, primary] plot[domain=0.05:2.2, samples=60] (\x,{\x*ln(\x)});
\draw[emph, accent] plot[domain=0.0:2.2, samples=60] (\x,{(\x-1)^2});
\draw[emph, dashed] plot[domain=0.0:2.2, samples=60] (\x,{abs(\x-1)/2});
\draw[emph, dotted] plot[domain=0.0:2.2, samples=60] (\x,{(sqrt(\x)-1)^2});
\node[tick, below] at (1,0) {$1$};
\end{tikzpicture}
\end{center}
```

The generators $f$ of KL ($t\ln t$), $\chi^2$, total variation and squared Hellinger distance. Each is convex and vanishes at $t=1$, where $P=Q$.

:::

::: {#thm-f-divergence-properties .theorem name="Properties of f-divergences"}

1. $D_f(P\,\|\,Q)\ge0$, with equality when $P=Q$.
2. (Data processing) For any kernel $P_{Y\mid X}$, $D_f(P_Y\,\|\,Q_Y)\le D_f(P_X\,\|\,Q_X)$.
3. (Joint convexity) $(P,Q)\mapsto D_f(P\,\|\,Q)$ is convex.

:::

::: {.proof}

1. By Jensen, $\sum_xQ(x)f\bigl(\frac{P(x)}{Q(x)}\bigr)\ge f\bigl(\sum_xP(x)\bigr)=f(1)=0$.

2. Write $P_Y(y)/Q_Y(y)=\sum_xQ_{X\mid Y}(x\mid y)\frac{P_X(x)}{Q_X(x)}$ using the kernel, where $Q_{X\mid Y}$ is the posterior under the prior $Q_X$. By Jensen, $f\bigl(\frac{P_Y(y)}{Q_Y(y)}\bigr)\le\sum_xQ_{X\mid Y}(x\mid y)f\bigl(\frac{P_X(x)}{Q_X(x)}\bigr)$. Multiplying by $Q_Y(y)$ and summing over $y$ gives $D_f(P_Y\,\|\,Q_Y)\le D_f(P_X\,\|\,Q_X)$.

3. The perspective $(p,q)\mapsto q\,f(p/q)$ of a convex $f$ is jointly convex on $\mathbb R_+^2$, and $D_f$ is a sum of such terms.

:::

The case $f(t)=t\log t$ gives data processing and convexity of KL. Applying data processing to the indicator of an optimal event also yields the comparison between distances.

::: {#thm-pinsker .theorem name="Pinsker's inequality"}

For all $P,Q$, with KL measured in nats,
$$\operatorname{TV}(P,Q)\ \le\ \sqrt{\tfrac12D(P\,\|\,Q)} .$$

:::

::: {.proof}

1. Let $A^*=\{x:P(x)>Q(x)\}$ be the event of @prp-total-variation-formula, so $\operatorname{TV}(P,Q)=P(A^*)-Q(A^*)$. With $p=P(A^*)$ and $q=Q(A^*)$, data processing for $Y=\mathbf 1\{X\in A^*\}$ gives $D(P\,\|\,Q)\ge d(p\,\|\,q)$.

2. Fix $p$ and set $\varphi(q)=d(p\,\|\,q)-2(p-q)^2$ for $q\in(0,1)$. Then $\varphi(p)=0$ and
$$\varphi'(q)=\frac{q-p}{q(1-q)}+4(p-q)=(q-p)\Bigl(\frac1{q(1-q)}-4\Bigr).$$
Since $q(1-q)\le\frac14$, the bracket is $\ge0$, so $\varphi$ decreases for $q<p$ and increases for $q>p$, hence $\varphi\ge0$.

3. Thus $D(P\,\|\,Q)\ge d(p\,\|\,q)\ge2(p-q)^2=2\operatorname{TV}(P,Q)^2$.

:::

A second consequence is that KL behaves like a squared distance for nearby distributions. Writing $P_\lambda=\lambda P+(1-\lambda)Q$, the generator $g(t)=t\ln t-(t-1)$ has $g(1)=g'(1)=0$ and $g''(1)=1$, and $D(P_\lambda\,\|\,Q)=E_Q\bigl[g\bigl(1+\lambda(\tfrac PQ-1)\bigr)\bigr]$, so a second-order expansion gives
$$D(P_\lambda\,\|\,Q)=\frac{\lambda^2}{2}\,\log e\ \chi^2(P\,\|\,Q)+o(\lambda^2),\qquad\lambda\to0 .$$
For a smooth parametric family this is the source of Fisher information: $D(P_{\theta+\delta}\,\|\,P_\theta)=\frac{\delta^2}2\log e\,J(\theta)+o(\delta^2)$, where $J$ is the quantity of @def-fisher-information. The Fisher information is therefore the local curvature of the KL divergence, which is the link from this subject to asymptotic statistics. For a numerical check, with $P=(.5,.3,.2)$, $Q=(.2,.3,.5)$ and $\lambda=0.01$, the exact value of $D(P_\lambda\,\|\,Q)$ is $3.14\times10^{-5}$ and the expansion gives $3.15\times10^{-5}$.
