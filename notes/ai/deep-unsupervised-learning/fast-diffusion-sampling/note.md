---
title: "Fast and Guided Diffusion Sampling"
sources: [cs231na-3]
requires: [ai/deep-unsupervised-learning/diffusion-models, ai/deep-unsupervised-learning/score-matching, ai/sequence-models/self-attention]
status: draft
---

<!-- Added 2027-01-01 in our own wording; the propositions are proved in our own steps and the numbers were computed in Python. Classifier-free guidance follows Stanford CS231n assignment 3 (moved from diffusion-models). 2027-01-02: guidance and clipping inside DDIM, with settings checked by our own runs. -->
<!-- TODO: paper Song, Meng, Ermon 2021 (DDIM); Dhariwal and Nichol 2021 (classifier guidance); Ho and Salimans 2022 (classifier-free guidance); Rombach et al. 2022 (latent diffusion); none is in raw/. -->

A DDPM (@def-ddpm) calls its network once per step, often $1000$ times for one sample. Can the same trained network sample in $50$ steps, follow a condition, and afford large images?

The idea for speed: training only ever used the distribution of $\mathbf{x}_t$ given $\mathbf{x}_0$ (@prp-diffusion-marginal), never the chain that links the steps. Any other process with the same distributions can be run backwards with the same network, and some of them allow large steps. On a toy problem two large steps already land near a data point (@exm-fast-diffusion-sampling-run).

::: {#def-ddim-family .definition name="A family of processes with free noise size"}

Put $\bar\alpha_0=1$ and choose $\sigma_t$ with $0\le\sigma_t^2\le1-\bar\alpha_{t-1}$. Define $q_\sigma(\mathbf{x}_T\mid\mathbf{x}_0)=q(\mathbf{x}_T\mid\mathbf{x}_0)$, and then, going down, $q_\sigma(\mathbf{x}_{t-1}\mid\mathbf{x}_t,\mathbf{x}_0)$ as the law of

$$
\mathbf{x}_{t-1}=\sqrt{\bar\alpha_{t-1}}\,\mathbf{x}_0+\sqrt{1-\bar\alpha_{t-1}-\sigma_t^2}\;\mathbf{e}_t+\sigma_t\mathbf{z},
$$

where $\mathbf{e}_t=(\mathbf{x}_t-\sqrt{\bar\alpha_t}\,\mathbf{x}_0)/\sqrt{1-\bar\alpha_t}$ is the noise contained in $\mathbf{x}_t$ and $\mathbf{z}\sim\mathcal N(\mathbf 0,I)$ is fresh.

:::

::: {#prp-ddim-marginals .proposition name="The marginals do not change"}

Under $q_\sigma$, for every $t$, $\mathbf{x}_t\mid\mathbf{x}_0\sim\mathcal N\bigl(\sqrt{\bar\alpha_t}\,\mathbf{x}_0,(1-\bar\alpha_t)I\bigr)$.

:::

::: {.proof}

1. Induction downwards; $t=T$ holds by definition.
2. If it holds at $t$, then $\mathbf{e}_t\sim\mathcal N(\mathbf 0,I)$.
3. In @def-ddim-family, $\mathbf{z}$ is independent of $\mathbf{e}_t$. So the noise in $\mathbf{x}_{t-1}$ is Gaussian with variance $(1-\bar\alpha_{t-1}-\sigma_t^2)+\sigma_t^2=1-\bar\alpha_{t-1}$.

:::

The noise prediction loss only involves these marginals, so the trained network serves every member of the family without retraining. The same induction works along any subsequence $0=t_0<t_1<\dots<t_S=T$ of the times, with $t_i,t_{i-1}$ in place of $t,t-1$. That is where the speed comes from: $S$ calls instead of $T$.

::: {#prp-ddim-ddpm .proposition name="DDPM is one member"}

With $\sigma_t^2=\tilde\beta_t$ the step of @def-ddim-family is the posterior of @prp-diffusion-posterior.

:::

::: {.proof}

1. $1-\bar\alpha_t-\beta_t=\alpha_t-\bar\alpha_t=\alpha_t(1-\bar\alpha_{t-1})$.
2. Hence $1-\bar\alpha_{t-1}-\tilde\beta_t=\alpha_t(1-\bar\alpha_{t-1})^2/(1-\bar\alpha_t)$.
3. So the coefficient of $\mathbf{x}_t$ in the mean is $c=\sqrt{\alpha_t}\,(1-\bar\alpha_{t-1})/(1-\bar\alpha_t)$.
4. The coefficient of $\mathbf{x}_0$ is $\sqrt{\bar\alpha_{t-1}}-\sqrt{\bar\alpha_t}\,c=\sqrt{\bar\alpha_{t-1}}\,\beta_t/(1-\bar\alpha_t)$. Both agree with @prp-diffusion-posterior, and so does the variance.

:::

::: {#def-ddim .definition name="DDIM sampling"}

*DDIM* runs the family backwards along a subsequence, with $\mathbf{x}_0$ replaced by its estimate from the network. A number $\eta\in[0,1]$ sets the noise: $\eta=0$ is deterministic, $\eta=1$ on all $T$ times is DDPM with variance $\tilde\beta_t$.

```{=latex}
\begin{algorithm}
\caption{DDIM sampling}
\begin{algorithmic}
\INPUT $\boldsymbol\varepsilon_\theta$, times $0=t_0<\dots<t_S=T$, $\eta\in[0,1]$
\OUTPUT a sample $\mathbf{x}$
\STATE $\mathbf{x}\sim\mathcal N(\mathbf 0,I)$
\FOR{$i=S,\dots,1$}
    \STATE $t\gets t_i$, $u\gets t_{i-1}$ \COMMENT{$\bar\alpha_0=1$}
    \STATE $\mathbf{e}\gets\boldsymbol\varepsilon_\theta(\mathbf{x},t)$
    \STATE $\hat{\mathbf{x}}_0\gets(\mathbf{x}-\sqrt{1-\bar\alpha_t}\,\mathbf{e})/\sqrt{\bar\alpha_t}$
    \STATE $a\gets(1-\bar\alpha_u)/(1-\bar\alpha_t)$
    \STATE $\sigma\gets\eta\sqrt{a\,(1-\bar\alpha_t/\bar\alpha_u)}$
    \STATE $c\gets\sqrt{1-\bar\alpha_u-\sigma^2}$
    \STATE $\mathbf{z}\sim\mathcal N(\mathbf 0,I)$
    \STATE $\mathbf{x}\gets\sqrt{\bar\alpha_u}\,\hat{\mathbf{x}}_0+c\,\mathbf{e}+\sigma\,\mathbf{z}$
\ENDFOR
\RETURN $\mathbf{x}$
\end{algorithmic}
\end{algorithm}
```

:::

::: {#prp-ddim-ode .proposition name="Deterministic DDIM is an Euler method"}

Let $\eta=0$, $\mathbf{y}_t=\mathbf{x}_t/\sqrt{\bar\alpha_t}$ and $\ell_t=\sqrt{(1-\bar\alpha_t)/\bar\alpha_t}$. One step from $t$ to $u$ is $\mathbf{y}_u=\mathbf{y}_t+(\ell_u-\ell_t)\,\mathbf{e}$: an Euler step of $d\mathbf{y}/d\ell=\boldsymbol\varepsilon_\theta$.

:::

::: {.proof}

1. With $\sigma=0$ the update divided by $\sqrt{\bar\alpha_u}$ is $\mathbf{y}_u=\hat{\mathbf{x}}_0+\ell_u\mathbf{e}$.
2. The definition of $\hat{\mathbf{x}}_0$ says $\hat{\mathbf{x}}_0=\mathbf{y}_t-\ell_t\mathbf{e}$.

:::

So a step may be large where $\boldsymbol\varepsilon_\theta$ changes slowly along the path. The equation $d\mathbf{y}/d\ell=\boldsymbol\varepsilon_\theta$ is the probability flow ODE of the continuous-time model, met later (@thm-probability-flow-ode).

::: {#fig-fast-diffusion-sampling-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->] (0,0) -- (5.90,0) node[lab,anchor=west] {$t$};
\draw[->] (0,-2.00) -- (0,2.00) node[lab,anchor=south] {$x_t$};
\draw[tick] (0.00,0) -- (0.00,-0.08) node[lab,anchor=north] {$0$};
\draw[tick] (2.75,0) -- (2.75,-0.08) node[lab,anchor=north] {$25$};
\draw[tick] (5.50,0) -- (5.50,-0.08) node[lab,anchor=north] {$50$};
\draw[faint,dashed] (0,0.9) -- (5.5,0.9);
\draw[faint,dashed] (0,-0.9) -- (5.5,-0.9);
\draw[faint] (5.500,1.620) -- (5.390,1.620) -- (5.280,1.620) -- (5.170,1.620) -- (5.060,1.620) -- (4.950,1.620) -- (4.840,1.619) -- (4.730,1.619) -- (4.620,1.619) -- (4.510,1.619) -- (4.400,1.619) -- (4.290,1.619) -- (4.180,1.618) -- (4.070,1.618) -- (3.960,1.617) -- (3.850,1.617) -- (3.740,1.617) -- (3.630,1.616) -- (3.520,1.615) -- (3.410,1.614) -- (3.300,1.613) -- (3.190,1.612) -- (3.080,1.610) -- (2.970,1.608) -- (2.860,1.606) -- (2.750,1.603) -- (2.640,1.599) -- (2.530,1.595) -- (2.420,1.589) -- (2.310,1.582) -- (2.200,1.573) -- (2.090,1.563) -- (1.980,1.551) -- (1.870,1.536) -- (1.760,1.519) -- (1.650,1.499) -- (1.540,1.477) -- (1.430,1.451) -- (1.320,1.423) -- (1.210,1.392) -- (1.100,1.358) -- (0.990,1.321) -- (0.880,1.281) -- (0.770,1.238) -- (0.660,1.193) -- (0.550,1.144) -- (0.440,1.094) -- (0.330,1.040) -- (0.220,0.983) -- (0.110,0.913) -- (0.000,0.900);
\draw[hl] (5.500,1.620) -- (4.400,1.609) -- (3.300,1.569) -- (2.200,1.481) -- (1.100,1.291) -- (0.000,0.900);
\draw[faint] (5.500,0.810) -- (5.390,0.810) -- (5.280,0.810) -- (5.170,0.810) -- (5.060,0.810) -- (4.950,0.810) -- (4.840,0.810) -- (4.730,0.810) -- (4.620,0.810) -- (4.510,0.810) -- (4.400,0.810) -- (4.290,0.810) -- (4.180,0.809) -- (4.070,0.809) -- (3.960,0.809) -- (3.850,0.809) -- (3.740,0.810) -- (3.630,0.810) -- (3.520,0.810) -- (3.410,0.811) -- (3.300,0.811) -- (3.190,0.812) -- (3.080,0.813) -- (2.970,0.815) -- (2.860,0.817) -- (2.750,0.819) -- (2.640,0.822) -- (2.530,0.826) -- (2.420,0.831) -- (2.310,0.837) -- (2.200,0.844) -- (2.090,0.852) -- (1.980,0.861) -- (1.870,0.871) -- (1.760,0.881) -- (1.650,0.892) -- (1.540,0.903) -- (1.430,0.913) -- (1.320,0.922) -- (1.210,0.929) -- (1.100,0.935) -- (0.990,0.939) -- (0.880,0.942) -- (0.770,0.942) -- (0.660,0.941) -- (0.550,0.938) -- (0.440,0.933) -- (0.330,0.926) -- (0.220,0.916) -- (0.110,0.903) -- (0.000,0.900);
\draw[hl] (5.500,0.810) -- (4.400,0.804) -- (3.300,0.786) -- (2.200,0.757) -- (1.100,0.795) -- (0.000,0.900);
\draw[faint] (5.500,0.225) -- (5.390,0.225) -- (5.280,0.225) -- (5.170,0.225) -- (5.060,0.225) -- (4.950,0.225) -- (4.840,0.225) -- (4.730,0.225) -- (4.620,0.225) -- (4.510,0.225) -- (4.400,0.225) -- (4.290,0.225) -- (4.180,0.225) -- (4.070,0.225) -- (3.960,0.225) -- (3.850,0.225) -- (3.740,0.225) -- (3.630,0.225) -- (3.520,0.225) -- (3.410,0.225) -- (3.300,0.226) -- (3.190,0.226) -- (3.080,0.227) -- (2.970,0.227) -- (2.860,0.228) -- (2.750,0.230) -- (2.640,0.231) -- (2.530,0.234) -- (2.420,0.236) -- (2.310,0.240) -- (2.200,0.245) -- (2.090,0.251) -- (1.980,0.259) -- (1.870,0.269) -- (1.760,0.283) -- (1.650,0.301) -- (1.540,0.324) -- (1.430,0.353) -- (1.320,0.389) -- (1.210,0.431) -- (1.100,0.478) -- (0.990,0.526) -- (0.880,0.574) -- (0.770,0.622) -- (0.660,0.668) -- (0.550,0.714) -- (0.440,0.758) -- (0.330,0.802) -- (0.220,0.844) -- (0.110,0.892) -- (0.000,0.900);
\draw[hl] (5.500,0.225) -- (4.400,0.223) -- (3.300,0.218) -- (2.200,0.212) -- (1.100,0.253) -- (0.000,0.815);
\draw[faint] (5.500,-0.450) -- (5.390,-0.450) -- (5.280,-0.450) -- (5.170,-0.450) -- (5.060,-0.450) -- (4.950,-0.450) -- (4.840,-0.450) -- (4.730,-0.450) -- (4.620,-0.450) -- (4.510,-0.450) -- (4.400,-0.450) -- (4.290,-0.450) -- (4.180,-0.450) -- (4.070,-0.450) -- (3.960,-0.450) -- (3.850,-0.450) -- (3.740,-0.450) -- (3.630,-0.450) -- (3.520,-0.450) -- (3.410,-0.451) -- (3.300,-0.451) -- (3.190,-0.452) -- (3.080,-0.453) -- (2.970,-0.454) -- (2.860,-0.456) -- (2.750,-0.458) -- (2.640,-0.461) -- (2.530,-0.465) -- (2.420,-0.470) -- (2.310,-0.476) -- (2.200,-0.483) -- (2.090,-0.493) -- (1.980,-0.505) -- (1.870,-0.519) -- (1.760,-0.537) -- (1.650,-0.557) -- (1.540,-0.581) -- (1.430,-0.608) -- (1.320,-0.636) -- (1.210,-0.665) -- (1.100,-0.693) -- (0.990,-0.721) -- (0.880,-0.748) -- (0.770,-0.773) -- (0.660,-0.797) -- (0.550,-0.820) -- (0.440,-0.841) -- (0.330,-0.860) -- (0.220,-0.878) -- (0.110,-0.897) -- (0.000,-0.900);
\draw[hl] (5.500,-0.450) -- (4.400,-0.447) -- (3.300,-0.437) -- (2.200,-0.423) -- (1.100,-0.486) -- (0.000,-0.894);
\draw[faint] (5.500,-1.260) -- (5.390,-1.260) -- (5.280,-1.260) -- (5.170,-1.260) -- (5.060,-1.260) -- (4.950,-1.260) -- (4.840,-1.260) -- (4.730,-1.260) -- (4.620,-1.259) -- (4.510,-1.259) -- (4.400,-1.259) -- (4.290,-1.259) -- (4.180,-1.259) -- (4.070,-1.259) -- (3.960,-1.259) -- (3.850,-1.258) -- (3.740,-1.258) -- (3.630,-1.258) -- (3.520,-1.258) -- (3.410,-1.258) -- (3.300,-1.258) -- (3.190,-1.258) -- (3.080,-1.259) -- (2.970,-1.259) -- (2.860,-1.259) -- (2.750,-1.260) -- (2.640,-1.260) -- (2.530,-1.261) -- (2.420,-1.261) -- (2.310,-1.261) -- (2.200,-1.260) -- (2.090,-1.259) -- (1.980,-1.257) -- (1.870,-1.254) -- (1.760,-1.250) -- (1.650,-1.244) -- (1.540,-1.235) -- (1.430,-1.225) -- (1.320,-1.213) -- (1.210,-1.198) -- (1.100,-1.180) -- (0.990,-1.161) -- (0.880,-1.138) -- (0.770,-1.114) -- (0.660,-1.087) -- (0.550,-1.058) -- (0.440,-1.026) -- (0.330,-0.992) -- (0.220,-0.955) -- (0.110,-0.909) -- (0.000,-0.900);
\draw[hl] (5.500,-1.260) -- (4.400,-1.251) -- (3.300,-1.221) -- (2.200,-1.164) -- (1.100,-1.092) -- (0.000,-0.900);
\node[lab,anchor=east] at (-0.05,0.9) {$1$};
\node[lab,anchor=east] at (-0.05,-0.9) {$-1$};
\end{tikzpicture}
\end{center}
```

Deterministic DDIM on data that are $+1$ or $-1$ (dashed), with the schedule of the DDPM figure ($T=50$) and the exact predictor. Thin: all $50$ steps; thick: $5$ steps from the same five starts. Sampling runs from $t=50$ (noise, right) to $t=0$ (left).

:::

**Following a condition.** To sample images of a class or a prompt $c$, one needs the noise, or the score $\nabla\log p$ (@def-score-function), of $p_t(\mathbf{x}\mid c)$. With the exact predictor the two are related by $\boldsymbol\varepsilon=-\sqrt{1-\bar\alpha_t}\,\nabla\log p_t(\mathbf{x})$ (@thm-dsm-equivalence).

::: {#prp-classifier-guidance .proposition name="Classifier guidance"}

$\nabla_{\mathbf{x}}\log p_t(\mathbf{x}\mid c)=\nabla_{\mathbf{x}}\log p_t(\mathbf{x})+\nabla_{\mathbf{x}}\log p_t(c\mid\mathbf{x})$. So a classifier $p_\phi(c\mid\mathbf{x},t)$ trained on noisy images gives

$$
\hat{\boldsymbol\varepsilon}=\boldsymbol\varepsilon_\theta(\mathbf{x},t)-\gamma\sqrt{1-\bar\alpha_t}\,\nabla_{\mathbf{x}}\log p_\phi(c\mid\mathbf{x},t),
$$

where $\gamma=1$ gives the conditional noise and $\gamma>1$ pushes harder towards $c$.

:::

::: {.proof}

1. Bayes: $\log p_t(\mathbf{x}\mid c)=\log p_t(\mathbf{x})+\log p_t(c\mid\mathbf{x})-\log p(c)$.
2. Take the gradient in $\mathbf{x}$; the last term vanishes. Then multiply by $-\sqrt{1-\bar\alpha_t}$.

:::

Training a second network on noisy images can be avoided.

::: {#def-classifier-free-guidance .definition name="Classifier-free guidance"}

For a conditional model $\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t,c)$ trained with the condition $c$ replaced by a null condition $\varnothing$ on a random 10–20% of the examples, *classifier-free guidance* with weight $w\ge0$ samples with

$$
\tilde{\boldsymbol\varepsilon}=(1+w)\,\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t,c)-w\,\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t,\varnothing)
$$

in place of $\boldsymbol\varepsilon_\theta$ in the reverse step.

:::

In the DDIM algorithm only the line for $\mathbf{e}$ changes: $\mathbf{e}\gets\tilde{\boldsymbol\varepsilon}$, from two calls of the network at the same $\mathbf{x}$ and $t$. Programs often clip $\hat{\mathbf{x}}_0$ to the range of the data. Then compute the noise again from the clipped value,

$$
\mathbf{e}\gets\frac{\mathbf{x}-\sqrt{\bar\alpha_t}\,\hat{\mathbf{x}}_0}{\sqrt{1-\bar\alpha_t}},
$$

so that $\mathbf{x}$, $\hat{\mathbf{x}}_0$ and $\mathbf{e}$ still fit together. With guidance this matters: on eight Gaussians in the plane, with the number of the Gaussian as condition, $w=1$ and $50$ steps, at least $98\%$ of the samples end near the right centre with the new $\mathbf{e}$, and at most $11\%$ with the old one (five runs each).

Settings of these runs: those of @sec-ai-deep-unsupervised-learning-diffusion-models, with the condition as a one-hot vector in the input of the network, the zero vector as $\varnothing$ on $10\%$ of the examples, and $\hat{\mathbf{x}}_0$ clipped to $[-2.3,2.3]$.

The guided prediction moves away from what the model would do without the condition, so the samples follow the condition more closely; larger $w$ gains fidelity to $c$ and loses diversity. $w=0$ is the plain conditional model.

::: {#prp-cfg-score .proposition name="What guidance follows"}

For exact predictors, $\tilde{\boldsymbol\varepsilon}$ is the noise of the score $\nabla\log p_t(\mathbf{x}\mid c)+w\,\nabla\log p_t(c\mid\mathbf{x})$.

:::

::: {.proof}

1. Let $\mathbf{s}_c$ and $\mathbf{s}_\varnothing$ be the scores with and without $c$. Since $\boldsymbol\varepsilon=-\sqrt{1-\bar\alpha_t}\,\mathbf{s}$, $\tilde{\boldsymbol\varepsilon}$ is the noise of $\mathbf{s}_c+w(\mathbf{s}_c-\mathbf{s}_\varnothing)$.
2. By @prp-classifier-guidance, $\mathbf{s}_c-\mathbf{s}_\varnothing=\nabla\log p_t(c\mid\mathbf{x})$.

:::

This is the score of $p_t(\mathbf{x}\mid c)\,p_t(c\mid\mathbf{x})^w$ at each $t$ separately. These densities are in general not the noisy versions of one sharpened data distribution, so the samples have no such exact description.

**Large images.** The cost of each call grows with the number of pixels.

::: {#def-latent-diffusion .definition name="Latent diffusion"}

Train an encoder $E$ and a decoder $G$ with $G(E(\mathbf{x}))\approx\mathbf{x}$, with a small penalty on the codes, and freeze them. Train a diffusion model on the codes $\mathbf{z}=E(\mathbf{x})$. To sample, draw a code $\mathbf{z}$ by diffusion and output $G(\mathbf{z})$. A text condition enters the network through cross-attention (@def-cross-attention).

:::

For example, a $512\times512\times3$ image has $786432$ numbers and a $64\times64\times4$ code has $16384$, a factor of $48$.
