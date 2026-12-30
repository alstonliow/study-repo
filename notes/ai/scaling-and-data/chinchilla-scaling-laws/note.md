---
title: "Compute-Optimal Scaling Laws"
sources: [cs336a-3]
requires: [ai/language-models/transformer-resource-accounting]
status: draft
---

<!-- Added 2026-12-03 from the Stanford CS336 (Spring 2026) Assignment 3 handout (section 2, scaling laws from IsoFLOPs profiles, after Hoffmann et al. 2022, "Chinchilla"), in our own wording. The parametric-loss derivation of the optimal exponents is our own calculation; the loss form, the constants A, B, alpha and beta used in the example are illustrative values, not fitted here; they are close to the published Chinchilla fit (from memory, not checked). The vertex and regression formulas (2026-12-29) are our own. Kaplan et al. (2020) and Hoffmann et al. (2022) are not in raw/ and are not registered as resources. TODO: register them if the owner supplies the papers. -->

How should a fixed compute budget be split between a bigger model and more training data? Small experiments answer it, if the answer follows a smooth law that can be extrapolated.

::: {#def-compute-budget .definition name="Compute budget"}

Training a transformer with $N$ parameters on $D$ tokens costs about $C=6ND$ FLOPs (@prp-training-flops, with $B$ the number of tokens). A *compute-optimal* choice for a budget $C$ is the pair $(N,D)$ with $6ND=C$ that gives the lowest final loss.

:::

::: {#def-isoflops .definition name="IsoFLOPs profile and the fitted scaling law"}

For each of several budgets $C_i$, train models of several sizes $N_{ij}$, each on $D_{ij}=C_i/(6N_{ij})$ tokens, and record the final loss $L_{ij}$. The runs of one budget are an *IsoFLOPs profile*. The loss is empirically a convex, roughly quadratic function of $\log N$: a model that is too small cannot fit the data, one that is too large cannot take enough steps within $C_i$. Let $N_{\text{opt}}(C_i)$ be the size with the lowest loss in the profile (the best run, or the minimum of a fitted parabola), and $D_{\text{opt}}(C_i)=C_i/(6N_{\text{opt}}(C_i))$. Fit power laws
$$
N_{\text{opt}}\propto C^{a},\qquad D_{\text{opt}}\propto C^{b},\qquad a+b=1,
$$
by linear regression of $\log N_{\text{opt}}$ and $\log D_{\text{opt}}$ on $\log C_i$, and extrapolate to the target budget.

:::

The fit needs only two formulas. For three runs at sizes equally spaced in $\ln N$, spacing $h$, with losses $y_0,y_1,y_2$ and $y_1$ smallest, the vertex of the parabola through them is at
$$
\ln N=\ln N_1+\frac{h\,(y_0-y_2)}{2\,(y_0-2y_1+y_2)},
$$
where $N_1$ is the middle size. The line through the points $(x_i,z_i)=(\ln C_i,\ln N_{\text{opt}}(C_i))$ with least squared error has
$$
\begin{aligned}
a&=\frac{\sum_i(x_i-\bar x)(z_i-\bar z)}{\sum_i(x_i-\bar x)^2},\\
\ln c&=\bar z-a\bar x,
\end{aligned}
$$
with $\bar x,\bar z$ the means.

Taking the best run of a budget instead of the vertex snaps $N_{\text{opt}}$ to the sizes that were tried; @exm-chinchilla-scaling-laws-isoflops-run compares the two.

A budget can also be read as time: a machine that sustains $R$ FLOP/s for $t$ seconds spends $C=Rt$, and the fitted law says how large the model should be for, say, one night of training.

Since $N_{\text{opt}}D_{\text{opt}}=C/6$, the exponents satisfy $a+b=1$ exactly. A model for the loss explains where they come from.

::: {#thm-optimal-allocation .theorem name="Optimal allocation for a parametric loss"}

Suppose the loss is $L(N,D)=E+AN^{-\alpha}+BD^{-\beta}$ with $A,B,\alpha,\beta>0$. For a budget $C=6ND$ the loss is minimised at
$$
N_{\text{opt}}=\Bigl(\frac{\alpha A}{\beta B}\Bigr)^{\frac1{\alpha+\beta}}\Bigl(\frac C6\Bigr)^{\frac{\beta}{\alpha+\beta}},\qquad D_{\text{opt}}=\frac{C}{6N_{\text{opt}}}\propto C^{\frac{\alpha}{\alpha+\beta}},
$$
so $a=\beta/(\alpha+\beta)$ and $b=\alpha/(\alpha+\beta)$.

:::

::: {.proof}

1. Substitute $D=C/(6N)$: minimise $f(N)=AN^{-\alpha}+B(6N/C)^{\beta}$ over $N>0$ (the constant $E$ does not matter).

2. The derivative is $f'(N)=-\alpha AN^{-\alpha-1}+\beta B(6/C)^{\beta}N^{\beta-1}$, and it vanishes when $N^{\alpha+\beta}=\dfrac{\alpha A}{\beta B}\Bigl(\dfrac C6\Bigr)^{\beta}$.

3. The function $f$ is a sum of a decreasing and an increasing power of $N$ and $f'<0$ below this point and $f'>0$ above it, so it is the minimum.

4. Raising to the power $1/(\alpha+\beta)$ gives $N_{\text{opt}}$, and $D_{\text{opt}}=C/(6N_{\text{opt}})$ gives the exponent $1-a=\alpha/(\alpha+\beta)$.

:::

::: {#exm-scaling-numbers .example name="Illustrative numbers"}

Take $A=400$, $B=410$, $\alpha=0.34$, $\beta=0.28$ (illustrative; close to the values published for Chinchilla, not checked against the paper). Then $a=0.28/0.62=0.45$ and $b=0.55$. The optimal size at $C=10^{20}$ FLOPs is $N_{\text{opt}}=0.63\times10^9$ parameters (checked by a numerical search over $N$), and at $C=10^{22}$ it is $5.04\times10^{9}$: a $100\times$ larger budget calls for a model $100^{0.45}=8.0$ times larger and $100^{0.55}=12.5$ times more data. If $\alpha=\beta$, both exponents equal $\tfrac12$ and the optimal number of tokens per parameter does not change with scale.

:::

::: {#fig-chinchilla-scaling-laws-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[map] (0,0) -- (7.2,0); \draw[map] (0,0) -- (0,3.3);
\draw[hl] (0.5,2.9) .. controls (1.5,0.5) and (3.0,0.5) .. (4.0,1.5);
\draw[faint] (0.8,2.9) .. controls (2.0,1.4) and (3.5,1.0) .. (5.2,2.5);
\node[lab] at (1.5,0.9) {$\bullet$};
\node[lab] at (2.55,1.2) {$\bullet$};
\node[lab] at (3.6,-0.4) {model size $N$ (log scale) at fixed $C$};
\node[lab] at (-0.3,3.5) {loss};
\node[lab] at (4.9,1.0) {budget $C_1$};
\node[lab] at (6.2,2.5) {budget $C_2>C_1$};
\end{tikzpicture}
\end{center}
```

Two IsoFLOPs profiles: loss against model size at fixed budget; each has a minimum (dots), and the minima move to larger $N$ as the budget grows, which is what the power law fits

:::
