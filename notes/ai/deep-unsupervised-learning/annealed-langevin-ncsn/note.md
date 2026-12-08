---
title: "Langevin Dynamics and Noise Conditional Score Networks"
sources: [res-song-2019-score-matching-score-matching, res-song-2019-score-matching-ncsn]
requires: [ai/deep-unsupervised-learning/score-matching]
status: draft
---

<!-- Added 2026-12-08 for Stanford CS236 from Song and Ermon 2019, Sections 2.2 to 4, in our own wording; the toy experiment (mode weights 0.2 and 0.8, 4000 chains) was run in Python for this note with the exact perturbed scores; the claim about mixing is argued, not proved. -->

A score network gives the gradient of the log-density, and Langevin dynamics turns a gradient into samples. Two obstacles remain for real data: scores are badly estimated where there are few data, and the chain does not find the relative weights of separated modes. Song and Ermon remove both by adding noise at several levels.

::: {#def-langevin-dynamics .definition name="Langevin dynamics"}

For a density $p$, step size $\varepsilon>0$ and an initial point $\tilde{\mathbf{x}}_0\sim\pi$, *Langevin dynamics* iterates

$$
\tilde{\mathbf{x}}_t=\tilde{\mathbf{x}}_{t-1}+\frac{\varepsilon}{2}\nabla_{\mathbf{x}}\log p(\tilde{\mathbf{x}}_{t-1})+\sqrt{\varepsilon}\,\mathbf{z}_t,\qquad\mathbf{z}_t\sim\mathcal N(\mathbf 0,I).
$$

As $\varepsilon\to0$ and $t\to\infty$, $\tilde{\mathbf{x}}_t$ is distributed as $p$ under regularity conditions; for fixed $\varepsilon$ a Metropolis–Hastings correction is needed, usually ignored in practice. Only the score of $p$ appears, so one may use $s_\theta\approx\nabla\log p_{\mathrm{data}}$.

:::

It is the Euler discretisation, with time step $\varepsilon$, of the stochastic differential equation $d\mathbf{x}=\tfrac12\nabla\log p(\mathbf{x})\,dt+d\mathbf{w}$. Its density obeys the Fokker–Planck equation $\partial_tp_t=-\nabla\cdot\bigl(\tfrac12p_t\nabla\log p\bigr)+\tfrac12\Delta p_t$, and for $p_t=p$ the right side is $-\tfrac12\Delta p+\tfrac12\Delta p=0$, because $p\nabla\log p=\nabla p$. So $p$ is stationary.

Three obstacles appear when this is applied to a score network trained on images.

1. *Manifold hypothesis.* If the data lie on a low-dimensional manifold, $p_{\mathrm{data}}$ has no density on $\mathbb R^D$ and the score is undefined off the manifold.
2. *Low-density regions.* The objective of @def-score-matching weights the score error by $p_{\mathrm{data}}$, so the estimate is poor where there are few data, and Langevin chains start from such points.
3. *Mixing.* Near a mode of a mixture, the score depends on the other components only through their ratio to this one.

::: {#prp-score-ignores-weights .proposition name="The score forgets the mode weights"}

For $p=\sum_kw_kp_k$, $\nabla\log p=\sum_k r_k\nabla\log p_k$ with $r_k=w_kp_k/p$. At a point where $p_1\gg p_k$ for $k\ne1$, $r_1\approx1$ and $\nabla\log p\approx\nabla\log p_1$, whatever the weights $w_k$.

:::

::: {.proof}

1. $\nabla p=\sum_kw_k\nabla p_k=\sum_kw_kp_k\nabla\log p_k$; divide by $p$.
2. If $p_1\gg p_k$ the ratio $r_k=w_kp_k/p$ is small for $k\ne1$ and $r_1=1-\sum_{k\ne1}r_k\approx1$.

:::

So a chain started in one mode stays near it and the fractions of chains in the two modes do not reflect $w_1:w_2$. In the toy experiment with weights $0.2$ and $0.8$ and exact scores, $4000$ chains of plain Langevin dynamics ($\varepsilon=0.01$, $1000$ steps) put $0.50$ of the chains in the lighter mode, not $0.2$.

::: {#def-ncsn .definition name="Noise conditional score network"}

Take a geometric sequence $\sigma_1>\sigma_2>\dots>\sigma_L$, with $\sigma_1$ large and $\sigma_L$ small, and the perturbed densities $q_\sigma(\mathbf{x})=\int p_{\mathrm{data}}(\mathbf{t})\,\mathcal N(\mathbf{x};\mathbf{t},\sigma^2I)\,d\mathbf{t}$. An *NCSN* is one network $s_\theta(\mathbf{x},\sigma)$ with $s_\theta(\mathbf{x},\sigma_i)\approx\nabla\log q_{\sigma_i}(\mathbf{x})$ for all $i$. It is trained by the weighted sum of denoising objectives (@def-denoising-score-matching)

$$
\mathcal L(\theta)=\frac1L\sum_{i=1}^{L}\lambda(\sigma_i)\,\tfrac12\,\mathbb E_{p_{\mathrm{data}}(\mathbf{x})}\mathbb E_{\tilde{\mathbf{x}}\sim\mathcal N(\mathbf{x},\sigma_i^2I)}\Bigl\|s_\theta(\tilde{\mathbf{x}},\sigma_i)+\frac{\tilde{\mathbf{x}}-\mathbf{x}}{\sigma_i^2}\Bigr\|^2,\qquad\lambda(\sigma)=\sigma^2.
$$

:::

Noise helps against each obstacle: Gaussian noise has full support, so the perturbed data leave the manifold and the score exists (1); large noise fills the low-density regions (2); and the modes of $q_{\sigma_1}$ overlap, so the weights are recovered (3). The choice $\lambda(\sigma)=\sigma^2$ comes from an empirical observation that $\|s_\theta(\mathbf{x},\sigma)\|\propto1/\sigma$ at the optimum: then $\lambda(\sigma)\ell(\theta;\sigma)=\tfrac12\mathbb E\|\sigma s_\theta+(\tilde{\mathbf{x}}-\mathbf{x})/\sigma\|^2$ is of order one for every $\sigma$, so no noise level dominates.

::: {#def-annealed-langevin .definition name="Annealed Langevin dynamics"}

Given a trained NCSN, step size $\varepsilon$ and $T$ steps per level, start from an arbitrary $\tilde{\mathbf{x}}_0$ (noise). For $i=1,\dots,L$ set $\alpha_i=\varepsilon\sigma_i^2/\sigma_L^2$ and run $T$ steps

$$
\tilde{\mathbf{x}}_t=\tilde{\mathbf{x}}_{t-1}+\frac{\alpha_i}{2}s_\theta(\tilde{\mathbf{x}}_{t-1},\sigma_i)+\sqrt{\alpha_i}\,\mathbf{z}_t,
$$

and start level $i+1$ from the final point of level $i$. The output is the last point at level $L$, close to a sample of $p_{\mathrm{data}}$.

:::

The step size is proportional to $\sigma_i^2$ so that the ratio of drift to noise stays fixed: $\mathbb E\|\tfrac{\alpha_i}2 s_\theta\|^2/\mathbb E\|\sqrt{\alpha_i}\mathbf{z}\|^2\propto\tfrac14\mathbb E\|\sigma_is_\theta\|^2$, which is constant by the observation above. Samples from $q_{\sigma_{i-1}}$ lie in high-density regions of $q_{\sigma_i}$ because the two differ little, which is why the chain is well initialised at every level.

On the same toy mixture, with $L=10$ levels from $\sigma_1=10$ to $\sigma_{10}=0.1$, $T=100$ and exact perturbed scores, annealed dynamics put $0.22$ of the $4000$ chains in the lighter mode, close to $0.2$.

::: {#fig-annealed-langevin-ncsn-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\foreach \i/\t in {0/{$\sigma_1$ large: modes overlap},1/{$\sigma_2$},2/{$\dots$},3/{$\sigma_L$ small: $\approx p_{\mathrm{data}}$}} {
  \node[box,text width=3.4cm] (n\i) at (0,-1.1*\i) {\t};
}
\foreach \i in {0,1,2} { \pgfmathtruncatemacro{\j}{\i+1} \draw[->,emph] (n\i) -- node[lab,right] {$T$ steps, $\alpha_i\downarrow$} (n\j); }
\node[lab] at (-3.2,0) {start: noise};
\node[lab] at (-3.2,-3.3) {sample};
\draw[->,faint] (-3.0,-0.3) -- (-1.9,-0.3);
\draw[->,faint] (-1.9,-3.0) -- (-3.0,-3.0);
\end{tikzpicture}
\end{center}
```

Annealed Langevin dynamics: each level starts from the final point of the previous one, with a smaller step size.

:::
