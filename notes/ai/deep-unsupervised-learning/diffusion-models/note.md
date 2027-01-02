---
title: "Denoising Diffusion Models"
sources: [cs231na-3]
requires: [ai/deep-unsupervised-learning/variational-autoencoders, ai/convolutional-networks/convolutional-layers]
aliases: [ai/unsupervised-learning/diffusion-models]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS231n Assignment 3 (denoising diffusion probabilistic models: forward noising, noise and image prediction, U-Net, denoising loss, reverse sampling, classifier-free guidance), in our own wording; the two propositions are proved in our own steps; the noise schedule numbers were computed in Python. This note also fills the diffusion-model chapter that the CS229 integration left to the deep learning courses. -->
<!-- 2027-01-01: the bound on the log-likelihood is now proved in our own steps (after Ho et al. 2020, from memory of the paper, which is not in raw/; the formula was checked numerically). The remarks on implementation follow the Stanford CS231n assignment 3 code, in our own words. Classifier-free guidance moved to fast-diffusion-sampling. 2027-01-02: settings for a small experiment, checked by our own runs. -->
<!-- TODO: paper Ho, Jain, Abbeel 2020 (DDPM); Nichol and Dhariwal 2021 (cosine schedule); not in raw/. -->

A *diffusion model* generates data by learning to undo a fixed process that slowly turns data into noise. Training only asks a network to predict the noise added to a training image, a plain regression problem; sampling starts from pure noise and removes it step by step.

::: {#def-diffusion-forward-process .definition name="Forward (noising) process"}

Fix a number of steps $T$ and a *noise schedule* $0<\beta_1<\dots<\beta_T<1$; let $\alpha_t=1-\beta_t$ and $\bar\alpha_t=\prod_{s=1}^{t}\alpha_s$. Starting from a data point $\mathbf{x}_0\in\mathbb{R}^D$, the *forward process* is the Markov chain

$$
\mathbf{x}_t=\sqrt{\alpha_t}\,\mathbf{x}_{t-1}+\sqrt{\beta_t}\,\boldsymbol\varepsilon_t,\qquad \boldsymbol\varepsilon_t\sim\mathcal N(\mathbf 0,I)\ \text{independent},\qquad t=1,\dots,T,
$$

that is $q(\mathbf{x}_t\mid\mathbf{x}_{t-1})=\mathcal N(\sqrt{\alpha_t}\mathbf{x}_{t-1},\beta_tI)$.

:::

::: {#prp-diffusion-marginal .proposition name="Jumping to any step"}

For every $t$, $q(\mathbf{x}_t\mid\mathbf{x}_0)=\mathcal N\bigl(\sqrt{\bar\alpha_t}\,\mathbf{x}_0,\ (1-\bar\alpha_t)I\bigr)$; equivalently $\mathbf{x}_t=\sqrt{\bar\alpha_t}\,\mathbf{x}_0+\sqrt{1-\bar\alpha_t}\,\boldsymbol\varepsilon$ with $\boldsymbol\varepsilon\sim\mathcal N(\mathbf 0,I)$.

:::

::: {.proof}

1. Induction on $t$. For $t=1$ it is the definition, since $\bar\alpha_1=\alpha_1$ and $1-\alpha_1=\beta_1$.
2. Suppose $\mathbf{x}_{t-1}=\sqrt{\bar\alpha_{t-1}}\mathbf{x}_0+\sqrt{1-\bar\alpha_{t-1}}\,\boldsymbol\eta$ with $\boldsymbol\eta\sim\mathcal N(\mathbf 0,I)$ independent of $\boldsymbol\varepsilon_t$. Then $\mathbf{x}_t=\sqrt{\bar\alpha_t}\mathbf{x}_0+\sqrt{\alpha_t(1-\bar\alpha_{t-1})}\,\boldsymbol\eta+\sqrt{\beta_t}\,\boldsymbol\varepsilon_t$.
3. The last two terms are independent centred normals in each coordinate, so their sum is normal (@cor-sum-of-normals) with variance $\alpha_t-\bar\alpha_t+1-\alpha_t=1-\bar\alpha_t$.

:::

With the common linear schedule $\beta_t$ from $10^{-4}$ to $0.02$ over $T=1000$ steps, $\bar\alpha_{500}\approx0.079$ and $\bar\alpha_{1000}\approx4\times10^{-5}$: by the last step the signal coefficient $\sqrt{\bar\alpha_T}\approx0.006$, and $\mathbf{x}_T$ is essentially standard normal whatever $\mathbf{x}_0$ was.

::: {#prp-diffusion-posterior .proposition name="The forward process reversed, given the data point"}

For $t\ge2$, $q(\mathbf{x}_{t-1}\mid\mathbf{x}_t,\mathbf{x}_0)=\mathcal N(\tilde{\boldsymbol\mu}_t,\tilde\beta_tI)$ with

$$
\tilde{\boldsymbol\mu}_t=\frac{\sqrt{\bar\alpha_{t-1}}\,\beta_t}{1-\bar\alpha_t}\,\mathbf{x}_0+\frac{\sqrt{\alpha_t}\,(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}\,\mathbf{x}_t,\qquad \tilde\beta_t=\frac{1-\bar\alpha_{t-1}}{1-\bar\alpha_t}\,\beta_t .
$$

If $\mathbf{x}_t=\sqrt{\bar\alpha_t}\mathbf{x}_0+\sqrt{1-\bar\alpha_t}\,\boldsymbol\varepsilon$, then $\tilde{\boldsymbol\mu}_t=\dfrac{1}{\sqrt{\alpha_t}}\Bigl(\mathbf{x}_t-\dfrac{\beta_t}{\sqrt{1-\bar\alpha_t}}\,\boldsymbol\varepsilon\Bigr)$.

:::

::: {.proof}

1. Coordinates are independent, so work with one coordinate and $x_0$ fixed. By @prp-diffusion-marginal and @def-diffusion-forward-process, $x_{t-1}=\sqrt{\bar\alpha_{t-1}}x_0+\sqrt{1-\bar\alpha_{t-1}}\,\eta$ and $x_t=\sqrt{\alpha_t}x_{t-1}+\sqrt{\beta_t}\,\varepsilon_t$, so $(x_{t-1},x_t)$ is jointly Gaussian.
2. Its moments: $\operatorname{Var}(x_{t-1})=1-\bar\alpha_{t-1}$, $\operatorname{Var}(x_t)=1-\bar\alpha_t$, and $\operatorname{Cov}(x_{t-1},x_t)=\sqrt{\alpha_t}(1-\bar\alpha_{t-1})$.
3. By @thm-jointly-gaussian-conditional, the conditional mean is $\sqrt{\bar\alpha_{t-1}}x_0+\frac{\sqrt{\alpha_t}(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}\bigl(x_t-\sqrt{\bar\alpha_t}x_0\bigr)$. The coefficient of $x_0$ is $\sqrt{\bar\alpha_{t-1}}\bigl(1-\frac{\alpha_t(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}\bigr)=\sqrt{\bar\alpha_{t-1}}\frac{1-\alpha_t}{1-\bar\alpha_t}$, which is the claim since $1-\alpha_t=\beta_t$.
4. The conditional variance is $(1-\bar\alpha_{t-1})-\frac{\alpha_t(1-\bar\alpha_{t-1})^2}{1-\bar\alpha_t}=\frac{(1-\bar\alpha_{t-1})(1-\alpha_t)}{1-\bar\alpha_t}=\tilde\beta_t$.
5. Substituting $x_0=(x_t-\sqrt{1-\bar\alpha_t}\,\varepsilon)/\sqrt{\bar\alpha_t}$ and simplifying with $\bar\alpha_t=\alpha_t\bar\alpha_{t-1}$ gives the second form of $\tilde\mu_t$.

:::

::: {#def-ddpm .definition name="Denoising diffusion probabilistic model"}

A *DDPM* learns a network $\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t)$ that predicts the noise in $\mathbf{x}_t$. It is trained to minimize the *simple loss*

$$
L(\theta)=\mathbb E_{\mathbf{x}_0,\,t,\,\boldsymbol\varepsilon}\Bigl[\bigl\lVert\boldsymbol\varepsilon-\boldsymbol\varepsilon_\theta\bigl(\sqrt{\bar\alpha_t}\mathbf{x}_0+\sqrt{1-\bar\alpha_t}\,\boldsymbol\varepsilon,\ t\bigr)\bigr\rVert^2\Bigr],
$$

with $\mathbf{x}_0$ from the training data, $t$ uniform on $\{1,\dots,T\}$ and $\boldsymbol\varepsilon\sim\mathcal N(\mathbf 0,I)$. Its *reverse process* samples $\mathbf{x}_T\sim\mathcal N(\mathbf 0,I)$ and then, for $t=T,\dots,1$,

$$
\mathbf{x}_{t-1}=\frac{1}{\sqrt{\alpha_t}}\Bigl(\mathbf{x}_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\,\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t)\Bigr)+\sqrt{\tilde\beta_t}\,\mathbf{z},\qquad \mathbf{z}\sim\mathcal N(\mathbf 0,I),
$$

with $\mathbf{z}=\mathbf 0$ at the last step $t=1$.

:::

::: {#fig-diffusion-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->] (5.7,0) -- (-0.4,0) node[lab,anchor=east] {$t$};
\draw[->] (0,-2.08) -- (0,2.24) node[lab,anchor=south] {$x_t$};
\draw[tick] (0.0,0) -- (0.0,-0.08) node[lab,anchor=north] {$0$};
\draw[tick] (2.75,0) -- (2.75,-0.08) node[lab,anchor=north] {$25$};
\draw[tick] (5.5,0) -- (5.5,-0.08) node[lab,anchor=north] {$50$};
\draw[faint,dashed] (0,0.8) -- (5.5,0.8);
\draw[hl] (5.500,0.001) -- (5.390,0.120) -- (5.280,0.024) -- (5.170,-0.276) -- (5.060,-0.390) -- (4.950,-0.674) -- (4.840,-0.569) -- (4.730,-0.047) -- (4.620,-0.183) -- (4.510,-0.346) -- (4.400,-0.132) -- (4.290,0.020) -- (4.180,0.080) -- (4.070,-0.185) -- (3.960,-0.146) -- (3.850,0.110) -- (3.740,-0.261) -- (3.630,-0.334) -- (3.520,-0.811) -- (3.410,-1.063) -- (3.300,-1.439) -- (3.190,-1.334) -- (3.080,-1.508) -- (2.970,-1.255) -- (2.860,-1.050) -- (2.750,-0.946) -- (2.640,-1.416) -- (2.530,-1.350) -- (2.420,-1.165) -- (2.310,-0.954) -- (2.200,-1.121) -- (2.090,-1.026) -- (1.980,-1.034) -- (1.870,-0.990) -- (1.760,-0.569) -- (1.650,-0.548) -- (1.540,-0.373) -- (1.430,-0.051) -- (1.320,-0.016) -- (1.210,0.103) -- (1.100,0.246) -- (0.990,0.365) -- (0.880,0.304) -- (0.770,0.437) -- (0.660,0.686) -- (0.550,0.578) -- (0.440,0.735) -- (0.330,0.775) -- (0.220,0.764) -- (0.110,0.815) -- (0.000,0.800);
\draw[faint] (5.500,0.610) -- (5.390,0.128) -- (5.280,0.155) -- (5.170,0.355) -- (5.060,0.270) -- (4.950,0.494) -- (4.840,0.442) -- (4.730,0.644) -- (4.620,1.081) -- (4.510,0.784) -- (4.400,0.803) -- (4.290,0.611) -- (4.180,0.625) -- (4.070,0.234) -- (3.960,0.069) -- (3.850,0.039) -- (3.740,0.337) -- (3.630,0.681) -- (3.520,0.285) -- (3.410,0.080) -- (3.300,0.297) -- (3.190,-0.222) -- (3.080,-0.277) -- (2.970,-0.226) -- (2.860,0.171) -- (2.750,0.386) -- (2.640,0.332) -- (2.530,0.277) -- (2.420,0.259) -- (2.310,0.651) -- (2.200,0.565) -- (2.090,0.519) -- (1.980,0.619) -- (1.870,0.611) -- (1.760,0.592) -- (1.650,0.407) -- (1.540,0.456) -- (1.430,0.427) -- (1.320,0.676) -- (1.210,0.798) -- (1.100,0.794) -- (0.990,0.887) -- (0.880,0.824) -- (0.770,0.942) -- (0.660,0.901) -- (0.550,0.922) -- (0.440,0.770) -- (0.330,0.807) -- (0.220,0.731) -- (0.110,0.782) -- (0.000,0.800);
\draw[faint] (5.500,-0.244) -- (5.390,-0.527) -- (5.280,-0.401) -- (5.170,0.441) -- (5.060,0.124) -- (4.950,-0.084) -- (4.840,0.012) -- (4.730,0.196) -- (4.620,0.141) -- (4.510,0.084) -- (4.400,0.328) -- (4.290,0.490) -- (4.180,0.151) -- (4.070,0.144) -- (3.960,0.174) -- (3.850,-0.123) -- (3.740,0.000) -- (3.630,-0.211) -- (3.520,0.125) -- (3.410,0.212) -- (3.300,0.264) -- (3.190,0.128) -- (3.080,0.135) -- (2.970,-0.346) -- (2.860,-0.551) -- (2.750,-0.353) -- (2.640,-0.782) -- (2.530,-0.443) -- (2.420,-0.741) -- (2.310,-0.425) -- (2.200,-0.494) -- (2.090,-0.196) -- (1.980,-0.063) -- (1.870,-0.278) -- (1.760,0.093) -- (1.650,0.452) -- (1.540,0.485) -- (1.430,0.482) -- (1.320,0.503) -- (1.210,0.400) -- (1.100,0.635) -- (0.990,0.592) -- (0.880,0.631) -- (0.770,0.580) -- (0.660,0.576) -- (0.550,0.530) -- (0.440,0.738) -- (0.330,0.759) -- (0.220,0.827) -- (0.110,0.801) -- (0.000,0.800);
\draw[faint] (5.500,-0.556) -- (5.390,-0.601) -- (5.280,-0.723) -- (5.170,-0.631) -- (5.060,-0.682) -- (4.950,-0.700) -- (4.840,-1.080) -- (4.730,-1.227) -- (4.620,-0.544) -- (4.510,-0.690) -- (4.400,-0.942) -- (4.290,-0.724) -- (4.180,-0.191) -- (4.070,-0.594) -- (3.960,-0.574) -- (3.850,-0.681) -- (3.740,-1.108) -- (3.630,-0.763) -- (3.520,-0.665) -- (3.410,-0.546) -- (3.300,-0.664) -- (3.190,-0.437) -- (3.080,-0.494) -- (2.970,-0.436) -- (2.860,-0.627) -- (2.750,-0.818) -- (2.640,-0.356) -- (2.530,-0.380) -- (2.420,-0.208) -- (2.310,-0.125) -- (2.200,-0.135) -- (2.090,-0.151) -- (1.980,0.080) -- (1.870,0.098) -- (1.760,0.151) -- (1.650,0.235) -- (1.540,0.522) -- (1.430,0.678) -- (1.320,0.759) -- (1.210,0.677) -- (1.100,0.494) -- (0.990,0.687) -- (0.880,0.836) -- (0.770,0.810) -- (0.660,0.865) -- (0.550,0.917) -- (0.440,0.936) -- (0.330,0.927) -- (0.220,0.824) -- (0.110,0.813) -- (0.000,0.800);
\draw[faint] (5.500,-0.997) -- (5.390,-0.571) -- (5.280,-0.323) -- (5.170,0.031) -- (5.060,0.694) -- (4.950,1.151) -- (4.840,0.670) -- (4.730,0.062) -- (4.620,0.348) -- (4.510,0.008) -- (4.400,0.028) -- (4.290,0.319) -- (4.180,-0.197) -- (4.070,-0.802) -- (3.960,-0.622) -- (3.850,-0.521) -- (3.740,-0.514) -- (3.630,-0.421) -- (3.520,-0.592) -- (3.410,-0.926) -- (3.300,-0.849) -- (3.190,-0.994) -- (3.080,-1.298) -- (2.970,-1.002) -- (2.860,-0.875) -- (2.750,-0.638) -- (2.640,-0.761) -- (2.530,-0.784) -- (2.420,-0.875) -- (2.310,-0.920) -- (2.200,-0.709) -- (2.090,-0.723) -- (1.980,-0.486) -- (1.870,-0.273) -- (1.760,0.249) -- (1.650,0.055) -- (1.540,0.314) -- (1.430,0.368) -- (1.320,0.431) -- (1.210,0.265) -- (1.100,0.294) -- (0.990,0.498) -- (0.880,0.555) -- (0.770,0.625) -- (0.660,0.644) -- (0.550,0.804) -- (0.440,0.801) -- (0.330,0.661) -- (0.220,0.723) -- (0.110,0.783) -- (0.000,0.800);
\draw[faint] (5.500,-2.601) -- (5.390,-2.501) -- (5.280,-1.754) -- (5.170,-1.543) -- (5.060,-1.778) -- (4.950,-1.908) -- (4.840,-1.321) -- (4.730,-1.123) -- (4.620,-0.980) -- (4.510,-0.884) -- (4.400,-0.767) -- (4.290,-0.416) -- (4.180,-0.177) -- (4.070,-0.065) -- (3.960,-0.345) -- (3.850,-0.128) -- (3.740,-0.283) -- (3.630,0.097) -- (3.520,-0.235) -- (3.410,-0.211) -- (3.300,-0.150) -- (3.190,-0.450) -- (3.080,0.097) -- (2.970,0.523) -- (2.860,0.414) -- (2.750,0.628) -- (2.640,0.725) -- (2.530,0.096) -- (2.420,0.213) -- (2.310,0.249) -- (2.200,0.317) -- (2.090,0.130) -- (1.980,0.143) -- (1.870,0.179) -- (1.760,0.483) -- (1.650,0.583) -- (1.540,0.610) -- (1.430,0.900) -- (1.320,0.791) -- (1.210,0.731) -- (1.100,0.474) -- (0.990,0.756) -- (0.880,0.890) -- (0.770,0.975) -- (0.660,0.996) -- (0.550,0.941) -- (0.440,0.902) -- (0.330,0.835) -- (0.220,0.803) -- (0.110,0.801) -- (0.000,0.800);
\node[lab,anchor=east] at (-0.05,0.8) {$x_0=1$};
\end{tikzpicture}
\end{center}
```

The DDPM reverse process run on one-dimensional data that are always $x_0=1$, with $T=50$ steps, $\beta_t$ from $10^{-4}$ to $0.2$, and the exact noise prediction $\varepsilon=(x_t-\sqrt{\bar\alpha_t})/\sqrt{1-\bar\alpha_t}$ in place of a network. Six runs start from standard normal $x_{50}$ (right) and all end at $x_0=1$ (left).

:::

The reverse step is @prp-diffusion-posterior with the unknown noise replaced by its prediction. Equivalently the network predicts the clean image $\hat{\mathbf{x}}_0=(\mathbf{x}_t-\sqrt{1-\bar\alpha_t}\,\boldsymbol\varepsilon_\theta)/\sqrt{\bar\alpha_t}$, and the step samples from $q(\mathbf{x}_{t-1}\mid\mathbf{x}_t,\hat{\mathbf{x}}_0)$.

```{=latex}
\begin{algorithm}
\caption{DDPM training}
\begin{algorithmic}
\INPUT training data, schedule $\beta_{1..T}$, network $\boldsymbol\varepsilon_\theta$, learning rate
\OUTPUT trained parameters $\theta$
\REPEAT
    \STATE draw a minibatch of $\mathbf{x}_0$; for each, draw $t\sim\text{Uniform}\{1,\dots,T\}$ and $\boldsymbol\varepsilon\sim\mathcal N(\mathbf 0,I)$
    \STATE $\mathbf{x}_t\gets\sqrt{\bar\alpha_t}\mathbf{x}_0+\sqrt{1-\bar\alpha_t}\,\boldsymbol\varepsilon$
    \STATE take a gradient step on $\lVert\boldsymbol\varepsilon-\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t)\rVert^2$, averaged over the minibatch
\UNTIL{converged}
\end{algorithmic}
\end{algorithm}
```

```{=latex}
\begin{algorithm}
\caption{DDPM sampling}
\begin{algorithmic}
\INPUT trained $\boldsymbol\varepsilon_\theta$, schedule $\beta_{1..T}$
\OUTPUT a sample $\mathbf{x}_0$
\STATE $\mathbf{x}_T\sim\mathcal N(\mathbf 0,I)$
\FOR{$t=T,T-1,\dots,1$}
    \STATE $\mathbf{z}\sim\mathcal N(\mathbf 0,I)$ if $t>1$, else $\mathbf{z}\gets\mathbf 0$
    \STATE $\mathbf{x}_{t-1}\gets\frac{1}{\sqrt{\alpha_t}}\bigl(\mathbf{x}_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t)\bigr)+\sqrt{\tilde\beta_t}\,\mathbf{z}$
\ENDFOR
\RETURN $\mathbf{x}_0$
\end{algorithmic}
\end{algorithm}
```

@exm-diffusion-models-run does a training step and a whole sampling run by hand.

Settings that work for eight Gaussians of standard deviation $0.1$, centres on a circle of radius $2$ in the plane: the linear schedule from $10^{-4}$ to $0.02$ with $T=1000$, three hidden layers of $128$ ReLU units with input $(\mathbf{x}_t,t/T)$, Adam with rate $10^{-3}$, batch $256$, $10000$ steps. Then $94$ to $98\%$ of the samples lie within $0.3$ of a centre, and every centre gets its share (five seeds of five); the data themselves reach $98.9\%$. The scale of the step matters: with the raw $t$ as input, only $57$ to $75\%$ do.

Why should predicting noise give a model of the data? The DDPM is a latent variable model like a VAE (@def-vae), with latents $\mathbf{x}_1,\dots,\mathbf{x}_T$ and the forward process as a fixed encoder. The same kind of bound as for the ELBO (@def-elbo) turns into a weighted noise loss.

::: {#thm-ddpm-elbo .theorem name="The noise loss bounds the negative log-likelihood"}

Let $p_\theta(\mathbf{x}_{0:T})=p(\mathbf{x}_T)\prod_{t=1}^{T}p_\theta(\mathbf{x}_{t-1}\mid\mathbf{x}_t)$ with $p(\mathbf{x}_T)=\mathcal N(\mathbf 0,I)$, $p_\theta(\mathbf{x}_{t-1}\mid\mathbf{x}_t)=\mathcal N(\boldsymbol\mu_\theta(\mathbf{x}_t,t),\sigma_t^2I)$, $\sigma_t>0$, and

$$
\boldsymbol\mu_\theta=\frac{1}{\sqrt{\alpha_t}}\Bigl(\mathbf{x}_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\,\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t)\Bigr).
$$

Then, with $\mathbf{x}_t=\sqrt{\bar\alpha_t}\mathbf{x}_0+\sqrt{1-\bar\alpha_t}\,\boldsymbol\varepsilon$ and a constant $C$ that does not depend on $\theta$,

$$
\begin{aligned}
\mathbb E_{\mathbf{x}_0}\bigl[-\log p_\theta(\mathbf{x}_0)\bigr]&\le C+\sum_{t=1}^{T}w_t\,\mathbb E\lVert\boldsymbol\varepsilon-\boldsymbol\varepsilon_\theta(\mathbf{x}_t,t)\rVert^2,\\
w_t&=\frac{\beta_t^2}{2\sigma_t^2\,\alpha_t\,(1-\bar\alpha_t)}.
\end{aligned}
$$

:::

::: {.proof}

Fix $\mathbf{x}_0$; $\mathbb E_q$ is the expectation over $\mathbf{x}_{1:T}\sim q(\cdot\mid\mathbf{x}_0)$, and $D$ is the dimension.

1. Integrate out the latents: $p_\theta(\mathbf{x}_0)=\mathbb E_q\bigl[p_\theta(\mathbf{x}_{0:T})/q(\mathbf{x}_{1:T}\mid\mathbf{x}_0)\bigr]$. Since $-\log$ is convex, @thm-jensen-inequality gives $-\log p_\theta(\mathbf{x}_0)\le\mathbb E_q\bigl[-\log\bigl(p_\theta(\mathbf{x}_{0:T})/q(\mathbf{x}_{1:T}\mid\mathbf{x}_0)\bigr)\bigr]$.
2. The chain is Markov, so $q(\mathbf{x}_t\mid\mathbf{x}_{t-1})=q(\mathbf{x}_t\mid\mathbf{x}_{t-1},\mathbf{x}_0)$, and by Bayes this is $q(\mathbf{x}_{t-1}\mid\mathbf{x}_t,\mathbf{x}_0)\,q(\mathbf{x}_t\mid\mathbf{x}_0)/q(\mathbf{x}_{t-1}\mid\mathbf{x}_0)$ for $t\ge2$.
3. Multiply over $t=2,\dots,T$ and by $q(\mathbf{x}_1\mid\mathbf{x}_0)$. The ratios telescope: $q(\mathbf{x}_{1:T}\mid\mathbf{x}_0)=q(\mathbf{x}_T\mid\mathbf{x}_0)\prod_{t=2}^{T}q(\mathbf{x}_{t-1}\mid\mathbf{x}_t,\mathbf{x}_0)$.
4. So the bound of step 1 is

   $$
   \begin{aligned}
   \mathbb E_q\Bigl[&\log\frac{q(\mathbf{x}_T\mid\mathbf{x}_0)}{p(\mathbf{x}_T)}-\log p_\theta(\mathbf{x}_0\mid\mathbf{x}_1)\\
   &+\sum_{t=2}^{T}\log\frac{q(\mathbf{x}_{t-1}\mid\mathbf{x}_t,\mathbf{x}_0)}{p_\theta(\mathbf{x}_{t-1}\mid\mathbf{x}_t)}\Bigr].
   \end{aligned}
   $$

5. The first term is a KL divergence (@def-kl-divergence) without $\theta$. In term $t$ of the sum, average over $\mathbf{x}_{t-1}$ given $\mathbf{x}_t$ first: it is $\mathbb E_q$ of the divergence from $\mathcal N(\tilde{\boldsymbol\mu}_t,\tilde\beta_tI)$ to $\mathcal N(\boldsymbol\mu_\theta,\sigma_t^2I)$.
6. That divergence is $\frac D2\bigl(\rho_t-1-\log\rho_t\bigr)+\lVert\tilde{\boldsymbol\mu}_t-\boldsymbol\mu_\theta\rVert^2/(2\sigma_t^2)$ with $\rho_t=\tilde\beta_t/\sigma_t^2$.
7. By @prp-diffusion-posterior, $\tilde{\boldsymbol\mu}_t-\boldsymbol\mu_\theta=\dfrac{\beta_t}{\sqrt{\alpha_t}\sqrt{1-\bar\alpha_t}}(\boldsymbol\varepsilon_\theta-\boldsymbol\varepsilon)$. So the part of term $t$ with $\theta$ is $w_t\lVert\boldsymbol\varepsilon-\boldsymbol\varepsilon_\theta\rVert^2$.
8. For $t=1$, $-\log p_\theta(\mathbf{x}_0\mid\mathbf{x}_1)=\frac D2\log(2\pi\sigma_1^2)+\lVert\mathbf{x}_0-\boldsymbol\mu_\theta\rVert^2/(2\sigma_1^2)$. Since $1-\bar\alpha_1=\beta_1$, we have $\mathbf{x}_0=(\mathbf{x}_1-\sqrt{\beta_1}\,\boldsymbol\varepsilon)/\sqrt{\alpha_1}$, so $\mathbf{x}_0-\boldsymbol\mu_\theta=\sqrt{\beta_1/\alpha_1}\,(\boldsymbol\varepsilon_\theta-\boldsymbol\varepsilon)$. The weight is $\beta_1/(2\sigma_1^2\alpha_1)=w_1$. Average over $\mathbf{x}_0$; what is left without $\theta$ is $C$.

:::

Here $\sigma_1$ must be positive although $\tilde\beta_1=0$; one may take $\sigma_1^2=\beta_1$. The proof treats $\mathbf{x}_0$ as continuous; for 8-bit pixels the last factor is replaced by a discrete one (Ho et al., not proved here). The simple loss sets every $w_t$ to 1, so it is not itself a bound. With $\sigma_t^2=\beta_t$ and the linear schedule above, $w_1=0.5001$, $w_{10}=0.07372$ and $w_{500}=0.005503$: compared with the bound, the simple loss gives small $t$ much less weight.

In implementations, images are scaled to $[-1,1]$, and $\hat{\mathbf{x}}_0$ is usually clipped to that range before the mean of the reverse step is formed. The network may predict $\mathbf{x}_0$ instead of the noise: since $\boldsymbol\varepsilon-\hat{\boldsymbol\varepsilon}=\sqrt{\bar\alpha_t/(1-\bar\alpha_t)}\,(\hat{\mathbf{x}}_0-\mathbf{x}_0)$, the noise loss is the $\mathbf{x}_0$ loss weighted by $\bar\alpha_t/(1-\bar\alpha_t)$. A schedule may also be given through $\bar\alpha_t=f(t)/f(0)$, with $\beta_t=1-\bar\alpha_t/\bar\alpha_{t-1}$: the cosine schedule takes $f(t)=\cos^2\bigl(\frac{t/T+s}{1+s}\cdot\frac\pi2\bigr)$ with a small $s$ such as $0.008$ and every $\beta_t$ cut off at $0.999$ (without this $\beta_T=1$), the sigmoid schedule a rescaled sigmoid.

$\boldsymbol\varepsilon_\theta$ maps an image to an image of the same shape, so it is usually a *U-Net*: a convolutional encoder that halves the resolution and increases the channels a few times, a mirrored decoder that upsamples back, and skip connections that concatenate each encoder level's features to the decoder level of the same resolution. The step $t$ enters through a sinusoidal embedding (@def-sinusoidal-positional-encoding), and a text embedding may be added to it. In each block a small network turns this vector into a scale $a$ and a shift $b$ per channel, and the features become $(1+a)\odot h+b$.

Sampling here costs $T$ network calls and ignores any prompt: see fewer steps (@def-ddim) and guidance towards a condition (@def-classifier-free-guidance).
