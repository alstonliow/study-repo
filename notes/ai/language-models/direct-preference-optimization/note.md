---
title: "Direct Preference Optimization"
sources: [slp3-8.4]
requires: [ai/language-models/reward-models]
status: draft
---

<!-- Repaired 2026-12-25 (learning path, AI stage 5): terms glossed, the step from the optimal policy to the loss spelled out, gradient and computation added (our own derivation, checked numerically). -->

<!-- Edited 2026-12-03 (owner decision, merge plan): symbols o_w, o_l, o unified to y_w, y_l, y to match def-rlhf; status draft.
     Added 2026-12-03 from SLP3 (3rd edition draft), section 8.4 (alignment by preference-based learning, the KL-constrained objective, direct preference optimization), in our own wording; SLP3 states the closed form of the optimal policy without proof, the proof, the check at initialisation and the numerical example are our own. The proximal policy optimization stage is "TBD" in SLP3 and is not covered here. -->

Can a language model learn from preference pairs directly, with no reward model and without generating text during training? RLHF (@def-rlhf) needs both. Write $\pi_\theta(y\mid x)$ for the probability that the model being trained (the *policy*) gives the whole response $y$ to the prompt $x$, and $\pi_{\text{ref}}$ for a frozen copy of the instruction-tuned model. RLHF wants a high reward on the model's own samples while staying close to $\pi_{\text{ref}}$:
$$
\max_{\pi_\theta}\ \mathbb E_{x\sim D,\;y\sim\pi_\theta(\cdot\mid x)}\Bigl[r(x,y)-\beta\log\frac{\pi_\theta(y\mid x)}{\pi_{\text{ref}}(y\mid x)}\Bigr].
$$
The average of the log-ratio is the relative entropy (@def-relative-entropy) $\mathrm{KL}(\pi_\theta\,\|\,\pi_{\text{ref}})$. *Direct preference optimization* (DPO) rests on the fact that for one prompt the best distribution has a formula, which can be solved for the reward.

::: {#thm-kl-regularised-optimum .theorem name="Optimal KL-regularised policy"}

Fix a prompt $x$, a reward $r(x,\cdot)$ on finitely many outputs, $\beta>0$ and $\pi_{\text{ref}}(y\mid x)>0$. Among all distributions $\pi$ over these outputs, the objective $J(\pi)=\mathbb E_{y\sim\pi}\bigl[r(x,y)\bigr]-\beta\,\mathrm{KL}(\pi\,\|\,\pi_{\text{ref}})$ is maximised exactly by
$$
\pi^*(y\mid x)=\frac{\pi_{\text{ref}}(y\mid x)\,e^{r(x,y)/\beta}}{Z(x)},\qquad Z(x)=\sum_{y}\pi_{\text{ref}}(y\mid x)\,e^{r(x,y)/\beta}.
$$

:::

::: {.proof}

1. Since $r(x,y)=\beta\log\bigl(e^{r(x,y)/\beta}\bigr)$, rewrite $J(\pi)=-\beta\,\mathbb E_{y\sim\pi}\Bigl[\log\dfrac{\pi(y)}{\pi_{\text{ref}}(y)\,e^{r(x,y)/\beta}}\Bigr]$.

2. By the definition of $\pi^*$, $\pi_{\text{ref}}(y)\,e^{r(x,y)/\beta}=Z(x)\,\pi^*(y)$, so the logarithm is $\log\dfrac{\pi(y)}{\pi^*(y)}-\log Z(x)$.

3. Therefore $J(\pi)=-\beta\,\mathrm{KL}(\pi\,\|\,\pi^*)+\beta\log Z(x)$.

4. The relative entropy is non-negative and zero only for $\pi=\pi^*$ (Gibbs' inequality), so $J$ is maximal exactly at $\pi=\pi^*$.

:::

::: {#cor-dpo-implicit-reward .corollary name="The reward in terms of the optimal policy"}

Solving the theorem for the reward,
$$
r(x,y)=\beta\log\frac{\pi^*(y\mid x)}{\pi_{\text{ref}}(y\mid x)}+\beta\log Z(x).
$$
The sum defining $Z(x)$ runs over all possible outputs and cannot be computed, but $Z(x)$ depends on the prompt only.

:::

::: {#def-dpo-loss .definition name="Direct preference optimization (DPO) loss"}

Read the corollary backwards: any policy $\pi_\theta$ is the best one for the reward $\beta\log\frac{\pi_\theta}{\pi_{\text{ref}}}+\beta\log Z(x)$. So instead of fitting a reward and then a policy, fit $\pi_\theta$ such that *this* reward explains the preferences: put it into the Bradley–Terry model (@def-bradley-terry). In the difference $r(x,y_w)-r(x,y_l)$ the terms $\beta\log Z(x)$ cancel, and the negative log-likelihood of the preference data (@def-preference-data) becomes
$$
\mathcal L_{\text{DPO}}(\theta)=-\mathbb E_{(x,y_w,y_l)\sim D}\Bigl[\log\sigma\Bigl(\beta\log\frac{\pi_\theta(y_w\mid x)}{\pi_{\text{ref}}(y_w\mid x)}-\beta\log\frac{\pi_\theta(y_l\mid x)}{\pi_{\text{ref}}(y_l\mid x)}\Bigr)\Bigr].
$$
It is ordinary supervised learning on the preference pairs: no reward model is trained and no sample is drawn from $\pi_\theta$. Typical values are $\beta\in[0.01,0.1]$.

:::

The loss asks the log-ratio of the chosen output to exceed that of the rejected one. Only the difference enters, so it can fall even while both probabilities fall. A small $\beta$ needs a larger difference for the same value of $\sigma$, so it lets the policy move further, as in RLHF.

::: {#prp-dpo-initial-loss .proposition name="DPO at initialisation"}

If $\pi_\theta=\pi_{\text{ref}}$, the argument of $\sigma$ in @def-dpo-loss is $0$ for every pair and $\mathcal L_{\text{DPO}}=\log2$.

:::

::: {.proof}

1. If $\pi_\theta=\pi_{\text{ref}}$, both log-ratios are $\log1=0$.

2. Then each term is $-\log\sigma(0)=-\log\tfrac12=\log2$, and the average is $\log 2$.

:::

::: {#prp-dpo-gradient .proposition name="Gradient of the DPO loss"}

For one pair let $\rho(y)=\log\frac{\pi_\theta(y\mid x)}{\pi_{\text{ref}}(y\mid x)}$, $\delta=\beta\bigl(\rho(y_w)-\rho(y_l)\bigr)$ and $\ell=-\log\sigma(\delta)$. Then
$$
\nabla_\theta\ell=-\beta\bigl(1-\sigma(\delta)\bigr)\bigl[\nabla_\theta\log\pi_\theta(y_w\mid x)-\nabla_\theta\log\pi_\theta(y_l\mid x)\bigr].
$$

:::

::: {.proof}

1. $\ell=\log(1+e^{-\delta})$ has derivative $-(1-\sigma(\delta))$ in $\delta$.
2. $\pi_{\text{ref}}$ is frozen, so $\nabla_\theta\delta=\beta\bigl[\nabla_\theta\log\pi_\theta(y_w\mid x)-\nabla_\theta\log\pi_\theta(y_l\mid x)\bigr]$.
3. The chain rule multiplies the two.

:::

In a program, $\log\pi_\theta(y\mid x)=\sum_j\log P_\theta(y_j\mid x,y_{<j})$ runs over the tokens of the response, its end token included, not over the prompt. One step is then:

1. Run $\pi_{\text{ref}}$ on $(x,y_w)$ and $(x,y_l)$ and keep the two log-probabilities; no gradient is needed, and they can be computed once before training.
2. Run $\pi_\theta$ on both and form $\delta$ and $\ell$.
3. At each response token with logits $z_j$, the gradient of $\ell$ with respect to $z_j$ is $\mp\beta(1-\sigma(\delta))\bigl(\mathbf e_{y_j}-\operatorname{softmax}(z_j)\bigr)$, with $-$ for $y_w$ and $+$ for $y_l$. Backpropagate it and update $\theta$.

::: {#exm-dpo-one-pair .example name="One pair"}

Let $\beta=0.1$. After some training the chosen output has log-ratio $\log\pi_\theta/\pi_{\text{ref}}=+2$ and the rejected one $-1$. The argument of $\sigma$ is $0.1\,(2-(-1))=0.3$, the model's preference probability is $\sigma(0.3)=0.57$, and the loss is $-\log0.57=0.55$, below $\log2=0.69$. The derivative of the loss is $-\beta(1-\sigma)=-0.043$ with respect to the chosen log-ratio and $+0.043$ with respect to the rejected one.

:::

::: {#fig-direct-preference-optimization-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (d) at (0,0) {preference pairs $(x,y_w,y_l)$};
\node[box] (rf) at (0,-1.4) {frozen $\pi_{\text{ref}}$};
\node[hl box] (p) at (6.2,-0.7) {$\pi_\theta$: loss $-\log\sigma(\beta\Delta)$};
\draw[map] (d.east) -- (p.west);
\draw[map] (rf.east) -- (p.west);
\node[lab] at (11.4,-0.7) {$\Delta=\log\frac{\pi_\theta(y_w)}{\pi_{\text{ref}}(y_w)}-\log\frac{\pi_\theta(y_l)}{\pi_{\text{ref}}(y_l)}$};
\end{tikzpicture}
\end{center}
```

DPO trains the policy directly on the preference pairs, comparing its log-probabilities with those of the frozen reference; there is no reward model and no sampling loop

:::
