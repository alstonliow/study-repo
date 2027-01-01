---
title: "Score-Based Models and Stochastic Differential Equations"
sources: [res-song-2021-score-sde-perturbing-data-with-sdes, res-song-2021-score-sde-reversing-the-sde, res-song-2021-score-sde-examples, res-song-2021-score-sde-probability-flow]
requires: [ai/deep-unsupervised-learning/diffusion-models, ai/deep-unsupervised-learning/sdes-by-small-steps]
status: draft
---

<!-- Added 2026-12-08 for Stanford CS236 from Song et al. 2021, Sections 2 to 4, in our own wording; the VP computations and the probability flow equivalence are proved in steps, Anderson's reverse-time theorem is quoted. Architectural improvements and the experiments are not covered. -->
<!-- 2027-01-01: the densities of the reverse SDE are now derived in our own steps; the predictor-corrector pseudocode follows Song et al. 2021, Section 4.2 and Algorithm 1, in our own wording. -->

Score-based models with $L$ noise levels (@def-ncsn) and diffusion models (@def-ddpm) both perturb the data with more and more noise. Song et al. let the number of noise levels go to infinity, so the perturbation becomes a stochastic differential equation and generation becomes the same equation run backwards. Data $\pm1$ can be sampled this way with a few lines of arithmetic (@exm-score-based-sde-run).

::: {#def-forward-sde .definition name="Forward SDE"}

A *diffusion process* $\{\mathbf{x}(t)\}_{t\in[0,T]}$ solves the stochastic differential equation (@def-sde-small-steps)

$$
d\mathbf{x}=f(\mathbf{x},t)\,dt+g(t)\,d\mathbf{w},
$$

with drift $f$, scalar diffusion coefficient $g$ and a Wiener process $\mathbf{w}$; $\mathbf{x}(0)\sim p_0=p_{\mathrm{data}}$ and the coefficients are chosen so that $p_T$ is a simple prior such as a Gaussian. Write $p_t$ for the density of $\mathbf{x}(t)$ and $p_{0t}(\mathbf{x}(t)\mid\mathbf{x}(0))$ for the transition kernel.

:::

::: {#thm-reverse-sde .theorem name="Reverse-time SDE (Anderson, 1982)"}

The process of @def-forward-sde, run backwards from $T$ to $0$, is again a diffusion:

$$
d\mathbf{x}=\bigl[f(\mathbf{x},t)-g(t)^2\nabla_{\mathbf{x}}\log p_t(\mathbf{x})\bigr]dt+g(t)\,d\bar{\mathbf{w}},
$$

where $\bar{\mathbf{w}}$ is a Wiener process for time running backwards and $dt$ is a negative time step. In terms of $s=T-t$: if $\mathbf{y}_0\sim p_T$ and

$$
d\mathbf{y}=\bigl[-f(\mathbf{y},T-s)+g(T-s)^2\,\nabla\log p_{T-s}(\mathbf{y})\bigr]ds+g(T-s)\,d\mathbf{w},
$$

then $\mathbf{y}_s$ has density $p_{T-s}$.

:::

::: {.proof}

We prove the statement on densities, in one dimension, for positive smooth $p_t$ that obey @prp-fokker-planck (the VP drift and the reverse drift are not bounded; we assume the equation holds for them too). Anderson's theorem says more: the whole paths have the same law.

1. Put $q_s=p_{T-s}$, with $f,g$ taken at time $T-s$. Then $\partial_sq=-\partial_tp=(fq)'-\tfrac12g^2q''$.
2. The drift of $y$ is $b=-f+g^2q'/q$, so $bq=-fq+g^2q'$.
3. The Fokker–Planck equation of $y$ has the right side $-(bq)'+\tfrac12g^2q''$, which is $(fq)'-g^2q''+\tfrac12g^2q''=(fq)'-\tfrac12g^2q''$.
4. So $q$ solves the equation of $y$, with the right start. We assume that this solution is unique; hence $q_s$ is the density of $\mathbf{y}_s$.

:::

Where does the score come from? Look at one small step backwards by Bayes: given $x_{t+h}=y$, the density of $x_t=x$ is proportional to $p_t(x)\,\mathcal N(y;x+fh,g^2h)$. Put $u=x-y$, replace $f(x)$ by $f(y)$, and $\log p_t(x)$ by $\log p_t(y)+s\,u$ with $s$ the score at $y$. The exponent is then $-(u+(f-g^2s)h)^2/(2g^2h)$ plus a constant. So $x\approx y-(f-g^2s)h+g\sqrt h\,Z$, which is the reverse scheme; the dropped terms matter only at higher order in $h$ (not proved here).

The only unknown in the reverse equation is the score of the marginals $p_t$.

::: {#def-sde-score-model .definition name="Time-dependent score model"}

A *score-based model* is a network $s_\theta(\mathbf{x},t)$ trained by

$$
\theta^*=\arg\min_\theta\ \mathbb E_{t}\Bigl\{\lambda(t)\,\mathbb E_{\mathbf{x}(0)}\mathbb E_{\mathbf{x}(t)\mid\mathbf{x}(0)}\bigl\|s_\theta(\mathbf{x}(t),t)-\nabla_{\mathbf{x}(t)}\log p_{0t}(\mathbf{x}(t)\mid\mathbf{x}(0))\bigr\|^2\Bigr\},
$$

with $t$ uniform on $[0,T]$ and $\lambda(t)>0$, typically $\lambda\propto1/\mathbb E\|\nabla\log p_{0t}(\mathbf{x}(t)\mid\mathbf{x}(0))\|^2$. By @thm-dsm-equivalence the minimiser is $\nabla\log p_t$. When $f$ is affine the kernel $p_{0t}$ is Gaussian with known mean and variance, so the target is explicit. Plugging $s_\theta$ into @thm-reverse-sde gives a sampler: draw $\mathbf{x}(T)\sim p_T$ and integrate backwards.

For a Gaussian kernel $\mathbf{x}_t=a_t\mathbf{x}_0+b_t\boldsymbol\varepsilon$ the target is $\nabla\log p_{0t}=-\boldsymbol\varepsilon/b_t$. So a noise network (@def-ddpm) is a score model: $s_\theta(\mathbf{x},t)=-\boldsymbol\varepsilon_\theta(\mathbf{x},t)/b_t$, with $b_t=\sqrt{1-\bar\alpha_t}$ for DDPM, and $\lambda(t)=b_t^2$ turns the objective into $\lVert\boldsymbol\varepsilon_\theta-\boldsymbol\varepsilon\rVert^2$.

:::

::: {#prp-ve-vp-sde .proposition name="The two discrete schemes are SDEs"}

1. The noise levels of @def-ncsn, taken in increasing order $\sigma_1<\dots<\sigma_N$ (the reverse of the order used there), as the chain $\mathbf{x}_i=\mathbf{x}_{i-1}+\sqrt{\sigma_i^2-\sigma_{i-1}^2}\,\mathbf{z}_{i-1}$ ($\sigma_0=0$), become in the limit the *variance exploding* (VE) SDE $d\mathbf{x}=\sqrt{d[\sigma^2(t)]/dt}\,d\mathbf{w}$.
2. The DDPM chain $\mathbf{x}_i=\sqrt{1-\beta_i}\,\mathbf{x}_{i-1}+\sqrt{\beta_i}\,\mathbf{z}_{i-1}$ becomes the *variance preserving* (VP) SDE $d\mathbf{x}=-\tfrac12\beta(t)\mathbf{x}\,dt+\sqrt{\beta(t)}\,d\mathbf{w}$.

:::

::: {.proof}

1. Index by $t=i/N$, so the step is $\Delta t=1/N$. In the VE chain the increment has variance $\sigma^2(t+\Delta t)-\sigma^2(t)\approx\frac{d[\sigma^2]}{dt}\Delta t$, which is the variance of $\sqrt{d[\sigma^2]/dt}\,\Delta\mathbf{w}$.
2. In the DDPM chain put $\beta_i=\beta(t)\Delta t$. Then $\sqrt{1-\beta(t)\Delta t}\approx1-\tfrac12\beta(t)\Delta t$, so $\mathbf{x}(t+\Delta t)-\mathbf{x}(t)\approx-\tfrac12\beta(t)\mathbf{x}(t)\Delta t+\sqrt{\beta(t)\Delta t}\,\mathbf{z}$.
3. The last term has the variance of $\sqrt{\beta(t)}\,\Delta\mathbf{w}$ with $\Delta\mathbf{w}\sim\mathcal N(\mathbf 0,\Delta t\,I)$.

:::

::: {#prp-vp-kernel .proposition name="VP kernel and variance"}

Let $B(t)=\int_0^t\beta(s)\,ds$. For the VP SDE, $p_{0t}(\mathbf{x}(t)\mid\mathbf{x}(0))=\mathcal N\bigl(e^{-B(t)/2}\mathbf{x}(0),\,(1-e^{-B(t)})I\bigr)$. If $\mathbf{x}(0)$ has covariance $I$, so has $\mathbf{x}(t)$ for all $t$.

:::

::: {.proof}

1. By @prp-linear-sde-moments, coordinate by coordinate (the same steps work for a covariance matrix), the mean $\mathbf{m}$ and covariance $\Sigma$ obey $\mathbf{m}'=-\tfrac12\beta\mathbf{m}$ and $\Sigma'=-\beta\Sigma+\beta I$.
2. The first gives $\mathbf{m}(t)=e^{-B(t)/2}\mathbf{x}(0)$. For the second, $(e^{B}\Sigma)'=\beta e^{B}I$, so $\Sigma(t)=e^{-B}\Sigma(0)+(1-e^{-B})I$.
3. Conditioned on $\mathbf{x}(0)$, $\Sigma(0)=0$ and the kernel is Gaussian because the SDE is linear.
4. For any $\mathbf{x}(0)$, Gaussian or not, $\mathbf{x}(t)$ is then $e^{-B/2}\mathbf{x}(0)$ plus independent noise of covariance $(1-e^{-B})I$. So if $\mathbf{x}(0)$ has covariance $I$, that of $\mathbf{x}(t)$ is $e^{-B}I+(1-e^{-B})I=I$.

:::

Comparing with @prp-diffusion-marginal, $\bar\alpha_t$ corresponds to $e^{-B(t)}$, so the DDPM jump $q(\mathbf{x}_t\mid\mathbf{x}_0)$ is the VP kernel at the grid times. The VE SDE has a variance that grows without bound, hence its name. A third choice, the *sub-VP SDE*, $d\mathbf{x}=-\tfrac12\beta\mathbf{x}\,dt+\sqrt{\beta(1-e^{-2B})}\,d\mathbf{w}$, has a variance never larger than the VP one from the same start and, in the authors' experiments, gives better likelihoods (both stated here without proof).

::: {#thm-probability-flow-ode .theorem name="Probability flow ODE"}

The deterministic equation

$$
d\mathbf{x}=\Bigl[f(\mathbf{x},t)-\tfrac12g(t)^2\nabla_{\mathbf{x}}\log p_t(\mathbf{x})\Bigr]dt
$$

has solutions with the same marginal densities $p_t$ as the SDE of @def-forward-sde.

:::

::: {.proof}

1. The density of the SDE obeys the Fokker–Planck equation $\partial_tp_t=-\nabla\cdot(f\,p_t)+\tfrac12g^2\Delta p_t$ (@prp-fokker-planck).
2. Since $\Delta p_t=\nabla\cdot\nabla p_t=\nabla\cdot(p_t\nabla\log p_t)$, this equals $-\nabla\cdot\bigl(\bigl[f-\tfrac12g^2\nabla\log p_t\bigr]p_t\bigr)$.
3. This is the continuity equation of a deterministic flow with velocity $f-\tfrac12g^2\nabla\log p_t$, so $p_t$ solves the equation of that flow.
4. We assume that this equation has only one solution with the given $p_0$ (true for smooth velocities of at most linear growth). Then the flow carries $p_0$ to $p_t$ at every time.

:::

Because the ODE is deterministic and invertible, it is a continuous normalizing flow (@def-normalizing-flow): it encodes a data point $\mathbf{x}(0)$ into a latent $\mathbf{x}(T)$, decodes back, and gives the likelihood of the model exactly by the instantaneous change-of-variables formula (stated, not derived); adaptive ODE solvers reduce the number of score evaluations.

::: {#def-predictor-corrector .definition name="Predictor–corrector sampler"}

Discretise the time grid. At each step a *predictor* moves $\mathbf{x}_{i+1}$ to $\mathbf{x}_i$ by a numerical step of the reverse SDE, and a *corrector* then runs a few Langevin steps (@def-langevin-dynamics) with the score $s_\theta(\cdot,t_i)$ to improve the marginal of $\mathbf{x}_i$. The ancestral sampler of DDPM is one predictor; annealed Langevin dynamics (@def-annealed-langevin) is a corrector without a predictor.

```{=latex}
\begin{algorithm}
\caption{Predictor–corrector sampling}
\begin{algorithmic}
\INPUT score $s_\theta$, grid $t_i=t_{\min}+ih$, $h=(T-t_{\min})/N$
\INPUT corrector steps $M$, corrector step size $\epsilon$
\OUTPUT a sample $\mathbf{x}$
\STATE $\mathbf{x}\sim p_T$ \COMMENT{the prior}
\FOR{$i=N,N-1,\dots,1$}
    \STATE $t\gets t_i$, $\mathbf{z}\sim\mathcal N(\mathbf 0,I)$
    \IF{$i=1$}
        \STATE $\mathbf{z}\gets\mathbf 0$
    \ENDIF
    \STATE $\mathbf{d}\gets-f(\mathbf{x},t)+g(t)^2s_\theta(\mathbf{x},t)$
    \STATE $\mathbf{x}\gets\mathbf{x}+h\,\mathbf{d}+g(t)\sqrt h\,\mathbf{z}$ \COMMENT{predictor}
    \IF{$i>1$}
        \FOR{$j=1,\dots,M$}
            \STATE $\mathbf{z}\sim\mathcal N(\mathbf 0,I)$
            \STATE $\mathbf{q}\gets s_\theta(\mathbf{x},t-h)$
            \STATE $\mathbf{x}\gets\mathbf{x}+\frac{\epsilon}{2}\mathbf{q}+\sqrt\epsilon\,\mathbf{z}$
        \ENDFOR
    \ENDIF
\ENDFOR
\RETURN $\mathbf{x}$
\end{algorithmic}
\end{algorithm}
```

:::

::: {#fig-score-based-sde-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (d) at (0,0) {data $p_0$};
\node[box] (p) at (8,0) {prior $p_T$};
\draw[->,emph] (d.east) -- node[lab,above] {$d\mathbf{x}=f\,dt+g\,d\mathbf{w}$} (p.west);
\draw[<-,hl] (d.south) to[bend right=30] node[lab,below] {$d\mathbf{x}=[f-g^2\nabla\log p_t]dt+g\,d\bar{\mathbf{w}}$} (p.south);
\draw[dashed,->] ([yshift=0.25cm]p.north west) to[bend right=12] node[lab,above] {probability flow ODE} ([yshift=0.25cm]d.north east);
\end{tikzpicture}
\end{center}
```

Perturb data into a prior with the forward SDE (top arrow); the reverse SDE and the probability flow ODE both go back and need the score $\nabla\log p_t$.

:::
