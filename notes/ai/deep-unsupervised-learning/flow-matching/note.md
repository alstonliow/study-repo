---
title: "Flow Matching"
sources: []
requires: [ai/deep-unsupervised-learning/diffusion-models, ai/deep-unsupervised-learning/sdes-by-small-steps]
status: draft
---

<!-- Added 2027-01-01 in our own wording; the theorems are proved in our own steps and were checked numerically by finite differences; the numbers were computed in Python. -->
<!-- TODO: paper Lipman et al. 2023 (flow matching); Liu, Gong, Liu 2023 (rectified flow); neither is in raw/. -->

A diffusion model turns noise into data through a noising chain and its reversal. Can one learn directly a velocity that carries noise to data, by plain regression?

The idea: draw a noise point $x_0$ and a data point $x_1$, join them by a straight segment, and ask a network for the velocity of the segment at a random point of it. Many segments pass near the same point, so the network learns their average velocity, and that average moves the whole noise distribution onto the data. Note the direction of time: here $t=0$ is noise and $t=1$ is data, the opposite of diffusion.

::: {#def-probability-path .definition name="Probability path and velocity"}

A *probability path* is a family of densities $p_t$, $t\in[0,1)$. A velocity field $u_t(x)$ *generates* it if the continuity equation $\partial_tp_t=-\nabla\cdot(p_tu_t)$ holds: points with density $p_0$ moved by $dx/dt=u_t(x)$ then have density $p_t$ (assuming this equation has one solution).

:::

::: {#def-conditional-path .definition name="Straight conditional path"}

Let $x_0\sim\mathcal N(0,I)$ and $x_1\sim$ data be independent, and $x_t=(1-t)x_0+tx_1$. Given $x_1$, $x_t$ has the density $p_t(x\mid x_1)=\mathcal N(x;tx_1,(1-t)^2I)$. Its velocity is $x_1-x_0$, which written at the current point is

$$
u_t(x\mid x_1)=\frac{x_1-x}{1-t}.
$$

:::

::: {#thm-marginal-velocity .theorem name="The average velocity generates the mixture"}

Let $p_t(x)=\mathbb E_{x_1}\,p_t(x\mid x_1)$ be the density of $x_t$, for data with finite mean. The velocity

$$
u_t(x)=\mathbb E\bigl[u_t(x\mid x_1)\mid x_t=x\bigr]
$$

generates $p_t$.

:::

::: {.proof}

1. Take a smooth $\phi$ that vanishes outside a ball. Along each segment, $\frac d{dt}\phi(x_t)=\nabla\phi(x_t)\cdot(x_1-x_0)$.
2. Take expectations: $\frac d{dt}\mathbb E\,\phi(x_t)=\mathbb E\bigl[\nabla\phi(x_t)\cdot(x_1-x_0)\bigr]$.
3. Along the path $x_1-x_0=u_t(x_t\mid x_1)$. Averaging first over the pairs with the same $x_t$ gives $\mathbb E\bigl[\nabla\phi(x_t)\cdot u_t(x_t)\bigr]$.
4. So $\int\phi\,\partial_tp_t\,dx=\int p_t\,u_t\cdot\nabla\phi\,dx=-\int\phi\,\nabla\cdot(p_tu_t)\,dx$, by parts.
5. This holds for every $\phi$, so $\partial_tp_t=-\nabla\cdot(p_tu_t)$, as in step 7 of @prp-fokker-planck.

:::

The field $u_t$ needs an average over the whole data set. The loss that avoids it uses one pair at a time.

::: {#def-conditional-flow-matching .definition name="Conditional flow matching"}

Train a network $v_\theta(x,t)$ by minimising

$$
L_{\mathrm{CFM}}(\theta)=\mathbb E\,\bigl\lVert v_\theta(x_t,t)-(x_1-x_0)\bigr\rVert^2,
$$

with $t$ uniform on $[0,1)$ and $x_0,x_1,x_t$ as in @def-conditional-path. Then sample by solving $dx/dt=v_\theta(x,t)$ from $x_0\sim\mathcal N(0,I)$.

:::

::: {#thm-cfm-gradient .theorem name="The two losses have the same gradient"}

Let $L_{\mathrm{FM}}(\theta)=\mathbb E\,\lVert v_\theta(x_t,t)-u_t(x_t)\rVert^2$. For data with finite variance, $\nabla L_{\mathrm{CFM}}=\nabla L_{\mathrm{FM}}$ (gradient and expectation assumed to commute).

:::

::: {.proof}

1. Fix $t$ and expand both squares. The terms $\mathbb E\lVert v_\theta(x_t,t)\rVert^2$ are the same.
2. Cross term of $L_{\mathrm{CFM}}$: $\mathbb E\bigl[v_\theta(x_t,t)\cdot(x_1-x_0)\bigr]$. Average first over the pairs with the same $x_t$. Since $v_\theta(x_t,t)$ is then fixed, this is $\mathbb E\bigl[v_\theta(x_t,t)\cdot u_t(x_t)\bigr]$, the cross term of $L_{\mathrm{FM}}$.
3. The squared targets do not contain $\theta$. So $L_{\mathrm{CFM}}-L_{\mathrm{FM}}$ is a constant; average over $t$.

:::

The constant is $\mathbb E\lVert x_1-x_0-u_t(x_t)\rVert^2$, the spread of the segment velocities around their average. So the training loss does not go to $0$, even for a perfect network.

```{=latex}
\begin{algorithm}
\caption{Flow matching training}
\begin{algorithmic}
\INPUT training data, network $v_\theta$
\OUTPUT trained parameters $\theta$
\REPEAT
    \STATE $x_1\sim$ data, $x_0\sim\mathcal N(0,I)$, $t\sim\text{Uniform}[0,1)$
    \STATE $x\gets(1-t)\,x_0+t\,x_1$
    \STATE gradient step on $\lVert v_\theta(x,t)-(x_1-x_0)\rVert^2$
\UNTIL{converged}
\end{algorithmic}
\end{algorithm}
```

```{=latex}
\begin{algorithm}
\caption{Flow matching sampling}
\begin{algorithmic}
\INPUT trained $v_\theta$, number of steps $N$
\OUTPUT a sample $x$
\STATE $x\sim\mathcal N(0,I)$, $h\gets1/N$
\FOR{$n=0,1,\dots,N-1$}
    \STATE $x\gets x+h\,v_\theta(x,nh)$
\ENDFOR
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

The sampler uses $N$ Euler steps. @exm-flow-matching-run does one training step and one sampling run by hand.

Settings that work for eight Gaussians of standard deviation $0.1$, centres on a circle of radius $2$ in the plane: three hidden layers of $128$ ReLU units with input $(x,t)$, Adam with rate $10^{-3}$, batch $256$, $10000$ steps, $N=100$. About $95\%$ of the samples then lie within $0.3$ of a centre, and every centre gets its share (five seeds of five). The loss levels off near $3.6$, not at $0$.

::: {#fig-flow-matching-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->] (0,0) -- (5.90,0) node[lab,anchor=west] {$t$};
\draw[->] (0,-2.00) -- (0,2.00) node[lab,anchor=south] {$x_t$};
\draw[tick] (0.00,0) -- (0.00,-0.08) node[lab,anchor=north] {$0$};
\draw[tick] (2.75,0) -- (2.75,-0.08) node[lab,anchor=north] {$0.5$};
\draw[tick] (5.50,0) -- (5.50,-0.08) node[lab,anchor=north] {$1$};
\draw[hl] (0.000,1.620) -- (0.138,1.580) -- (0.275,1.541) -- (0.412,1.503) -- (0.550,1.467) -- (0.688,1.432) -- (0.825,1.398) -- (0.962,1.366) -- (1.100,1.335) -- (1.238,1.307) -- (1.375,1.280) -- (1.513,1.255) -- (1.650,1.232) -- (1.788,1.210) -- (1.925,1.191) -- (2.062,1.174) -- (2.200,1.158) -- (2.337,1.144) -- (2.475,1.131) -- (2.612,1.119) -- (2.750,1.108) -- (2.888,1.097) -- (3.025,1.086) -- (3.162,1.076) -- (3.300,1.065) -- (3.438,1.055) -- (3.575,1.045) -- (3.713,1.034) -- (3.850,1.024) -- (3.987,1.014) -- (4.125,1.003) -- (4.263,0.993) -- (4.400,0.983) -- (4.537,0.972) -- (4.675,0.962) -- (4.812,0.952) -- (4.950,0.941) -- (5.088,0.931) -- (5.225,0.921) -- (5.362,0.910) -- (5.500,0.900);
\draw[hl] (0.000,0.810) -- (0.138,0.790) -- (0.275,0.771) -- (0.412,0.752) -- (0.550,0.733) -- (0.688,0.716) -- (0.825,0.699) -- (0.962,0.683) -- (1.100,0.668) -- (1.238,0.654) -- (1.375,0.641) -- (1.513,0.630) -- (1.650,0.620) -- (1.788,0.611) -- (1.925,0.604) -- (2.062,0.599) -- (2.200,0.597) -- (2.337,0.596) -- (2.475,0.599) -- (2.612,0.604) -- (2.750,0.611) -- (2.888,0.621) -- (3.025,0.633) -- (3.162,0.646) -- (3.300,0.660) -- (3.438,0.675) -- (3.575,0.690) -- (3.713,0.705) -- (3.850,0.720) -- (3.987,0.735) -- (4.125,0.750) -- (4.263,0.765) -- (4.400,0.780) -- (4.537,0.795) -- (4.675,0.810) -- (4.812,0.825) -- (4.950,0.840) -- (5.088,0.855) -- (5.225,0.870) -- (5.362,0.885) -- (5.500,0.900);
\draw[hl] (0.000,0.225) -- (0.138,0.219) -- (0.275,0.214) -- (0.412,0.209) -- (0.550,0.204) -- (0.688,0.199) -- (0.825,0.194) -- (0.962,0.190) -- (1.100,0.186) -- (1.238,0.182) -- (1.375,0.178) -- (1.513,0.175) -- (1.650,0.172) -- (1.788,0.170) -- (1.925,0.169) -- (2.062,0.168) -- (2.200,0.168) -- (2.337,0.169) -- (2.475,0.172) -- (2.612,0.176) -- (2.750,0.183) -- (2.888,0.193) -- (3.025,0.206) -- (3.162,0.225) -- (3.300,0.249) -- (3.438,0.280) -- (3.575,0.317) -- (3.713,0.357) -- (3.850,0.398) -- (3.987,0.440) -- (4.125,0.482) -- (4.263,0.523) -- (4.400,0.565) -- (4.537,0.607) -- (4.675,0.649) -- (4.812,0.691) -- (4.950,0.733) -- (5.088,0.774) -- (5.225,0.816) -- (5.362,0.858) -- (5.500,0.900);
\draw[hl] (0.000,-0.450) -- (0.138,-0.439) -- (0.275,-0.428) -- (0.412,-0.418) -- (0.550,-0.407) -- (0.688,-0.398) -- (0.825,-0.388) -- (0.962,-0.380) -- (1.100,-0.371) -- (1.238,-0.364) -- (1.375,-0.356) -- (1.513,-0.350) -- (1.650,-0.345) -- (1.788,-0.340) -- (1.925,-0.337) -- (2.062,-0.335) -- (2.200,-0.335) -- (2.337,-0.336) -- (2.475,-0.340) -- (2.612,-0.347) -- (2.750,-0.357) -- (2.888,-0.371) -- (3.025,-0.388) -- (3.162,-0.410) -- (3.300,-0.434) -- (3.438,-0.461) -- (3.575,-0.490) -- (3.713,-0.519) -- (3.850,-0.548) -- (3.987,-0.577) -- (4.125,-0.607) -- (4.263,-0.636) -- (4.400,-0.665) -- (4.537,-0.695) -- (4.675,-0.724) -- (4.812,-0.753) -- (4.950,-0.783) -- (5.088,-0.812) -- (5.225,-0.841) -- (5.362,-0.871) -- (5.500,-0.900);
\draw[hl] (0.000,-1.260) -- (0.138,-1.229) -- (0.275,-1.199) -- (0.412,-1.169) -- (0.550,-1.141) -- (0.688,-1.114) -- (0.825,-1.087) -- (0.962,-1.062) -- (1.100,-1.039) -- (1.238,-1.017) -- (1.375,-0.996) -- (1.513,-0.978) -- (1.650,-0.961) -- (1.788,-0.946) -- (1.925,-0.933) -- (2.062,-0.922) -- (2.200,-0.913) -- (2.337,-0.906) -- (2.475,-0.901) -- (2.612,-0.898) -- (2.750,-0.896) -- (2.888,-0.895) -- (3.025,-0.895) -- (3.162,-0.895) -- (3.300,-0.895) -- (3.438,-0.895) -- (3.575,-0.895) -- (3.713,-0.896) -- (3.850,-0.896) -- (3.987,-0.896) -- (4.125,-0.897) -- (4.263,-0.897) -- (4.400,-0.897) -- (4.537,-0.898) -- (4.675,-0.898) -- (4.812,-0.898) -- (4.950,-0.899) -- (5.088,-0.899) -- (5.225,-0.899) -- (5.362,-0.900) -- (5.500,-0.900);
\draw[faint,dashed] (0,0.225) -- (5.5,-0.900);
\draw[faint,dashed] (0,-0.450) -- (5.5,0.900);
\draw[faint,dashed] (0,0.810) -- (5.5,-0.900);
\draw[faint,dashed] (0,-1.260) -- (5.5,0.900);
\node[lab,anchor=west] at (5.55,0.9) {$1$};
\node[lab,anchor=west] at (5.55,-0.9) {$-1$};
\end{tikzpicture}
\end{center}
```

Data $+1$ or $-1$. Dashed: some straight training segments from a noise point to a data point; they cross. Solid: paths of the exact average velocity $u_t$ from five starts; they never cross and they bend towards the data.

:::

::: {#prp-velocity-score .proposition name="Velocity and score carry the same information"}

For the straight path and $t<1$,

$$
u_t(x)=\frac{\mathbb E[x_1\mid x]-x}{1-t},\qquad\nabla\log p_t(x)=\frac{t\,u_t(x)-x}{1-t},
$$

where $\mathbb E[\cdot\mid x]$ is taken given $x_t=x$.

:::

::: {.proof}

1. The first formula is the definition of $u_t$.
2. As in @prp-score-ignores-weights, the score of a mixture is the average score of its parts: $\nabla\log p_t(x)=\mathbb E[\nabla\log p_t(x\mid x_1)\mid x]$.
3. This is $-\mathbb E[x-tx_1\mid x]/(1-t)^2=-\mathbb E[x_0\mid x]/(1-t)$.
4. From $x=tx_1+(1-t)x_0$ and $u_t=\mathbb E[x_1-x_0\mid x]$ we get $\mathbb E[x_0\mid x]=x-t\,u_t(x)$. Substitute.

:::

The same loss is also called *rectified flow*. A diffusion model (@def-ddpm) is the case $x_t=a_tx_1+b_tx_0$ with other coefficients $a_t,b_t$; DDPM has $a^2+b^2=1$, the straight path has $a+b=1$.
