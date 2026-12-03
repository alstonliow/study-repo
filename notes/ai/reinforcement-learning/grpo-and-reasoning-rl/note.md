---
title: "GRPO and Reinforcement Learning with Verifiable Rewards"
sources: [cs336a-5, cs336-17]
requires: [ai/language-models/direct-preference-optimization, ai/reinforcement-learning/improving-policy-gradient]
aliases: [ai/language-models/grpo-and-reasoning-rl]   # old ids (moved)
status: draft
---

<!-- Merge candidates for the owner (one-best-version rule): def-grpo and def-ppo in improving-policy-gradient (CS221) state the same ideas more briefly; this note adds the unbiasedness factor (G-1)/G of the group-mean baseline, the length-normalised token form and the gradient mask of the clipped objective. Kept as separate blocks with related= until the owner decides.
     Added 2026-12-03 from Stanford CS336 Lecture 17 (Spring 2025: policy gradient for language models, baselines, GRPO) and the Assignment 5 handout (Spring 2026 version, section 4 on deriving GRPO and section 6 on importance reweighting and clipping), in our own wording; the examples and the KL-estimator proposition are our own. Further sections of the handout (RFT, Dr. GRPO, MaxRL variants, GSPO) are only mentioned. The REINFORCE theorem and baselines are in ai/reinforcement-learning/policy-gradient and improving-policy-gradient; this note applies them to a language model. -->

Preference-based alignment (@def-rlhf, @def-dpo-loss) learns from human comparisons through a reward model. When correctness can be checked by a program, for instance the final answer of a mathematics problem, the reward can be read off directly: *reinforcement learning with verifiable rewards* (RLVR). It is the main tool for training models that reason at length.

::: {#def-llm-as-policy .definition name="A language model as a policy"}

For a prompt $x$, the model $\pi_\theta$ is a stochastic policy (@def-stochastic-policy) whose *state* is the prompt plus the tokens so far and whose *action* is the next token; a response $y=(y_1,\dots,y_T)$ is a trajectory, with $\pi_\theta(y\mid x)=\prod_t\pi_\theta(y_t\mid x,y_{<t})$. An *outcome reward* $r(y\mid x)$ depends on the whole response and is *verifiable* if a program computes it (for example $1$ if the extracted final answer is correct, else $0$). The objective is the expected reward
$$
J(\theta)=\mathbb E_{x}\,\mathbb E_{y\sim\pi_\theta(\cdot\mid x)}\bigl[r(y\mid x)\bigr].
$$
There is no discounting or bootstrapping, and the transition is deterministic: the next state is the old state with the token appended.

:::

::: {#prp-sequence-policy-gradient .proposition name="Policy gradient for responses"}

$$
\nabla_\theta J=\mathbb E_x\,\mathbb E_{y\sim\pi_\theta}\Bigl[r(y\mid x)\sum_{t=1}^{T}\nabla_\theta\log\pi_\theta(y_t\mid x,y_{<t})\Bigr],
$$
and subtracting from $r$ any baseline $b(x)$ that does not depend on $y$ leaves the expectation unchanged.

:::

::: {.proof}

1. The log-derivative trick, $\nabla\pi=\pi\nabla\log\pi$, gives $\nabla_\theta\mathbb E_{y\sim\pi_\theta}[r]=\sum_yr\,\nabla\pi_\theta(y\mid x)=\mathbb E_y[r\,\nabla\log\pi_\theta(y\mid x)]$.

2. The log of a product is a sum, so $\nabla\log\pi_\theta(y\mid x)=\sum_t\nabla\log\pi_\theta(y_t\mid x,y_{<t})$.

3. For a baseline, $\mathbb E_y[\nabla\log\pi_\theta(y\mid x)]=\nabla\sum_y\pi_\theta(y\mid x)=\nabla1=0$, so $\mathbb E_y[b(x)\nabla\log\pi_\theta]=0$.

:::

With a binary reward the plain estimator only moves probability towards correct responses, as supervised fine-tuning on the model's own correct samples would, and with sparse rewards (few correct samples) its variance is high. Baselines fix this. In a language model there is a natural one: several responses to the same prompt.

::: {#prp-group-baseline .proposition name="The group-mean baseline"}

Draw $G$ responses $y_1,\dots,y_G\sim\pi_\theta(\cdot\mid x)$ independently and let $\mu=\frac1G\sum_jr(y_j\mid x)$. Then
$$
\mathbb E\Bigl[\frac1G\sum_{j=1}^G\bigl(r(y_j\mid x)-\mu\bigr)\nabla\log\pi_\theta(y_j\mid x)\Bigr]=\frac{G-1}{G}\,\mathbb E_{y}\bigl[r(y\mid x)\nabla\log\pi_\theta(y\mid x)\bigr].
$$
The baseline depends on the sample, yet the estimator is still unbiased up to the factor $\frac{G-1}G$ (which a constant learning rate absorbs).

:::

::: {.proof}

1. By symmetry all $G$ terms have the same expectation; consider $j=1$: $\mathbb E[(r_1-\mu)g_1]$ with $g_j=\nabla\log\pi_\theta(y_j\mid x)$.

2. Write $\mu=\frac1Gr_1+\mu'$ with $\mu'=\frac1G\sum_{j\ge2}r_j$, independent of $y_1$. Then $\mathbb E[(r_1-\mu)g_1]=(1-\tfrac1G)\mathbb E[r_1g_1]-\mathbb E[\mu']\,\mathbb E[g_1]$.

3. The last term vanishes because $\mathbb E[g_1]=0$ (step 3 of @prp-sequence-policy-gradient). The first is $\frac{G-1}G\mathbb E[r_1g_1]$.

:::

::: {#def-grpo-estimator .definition name="The GRPO gradient estimator with standardised advantages and length normalisation" related="def-grpo"}

For a batch of prompts $x^{(1)},\dots,x^{(B)}$ draw $G$ responses $y^{(i,j)}\sim\pi_\theta(\cdot\mid x^{(i)})$ each, and compute the rewards $r_{ij}$, the group mean $\mu_i$ and the group standard deviation $\sigma_i$. The *advantage* of a response is $A_{ij}=(r_{ij}-\mu_i)/\sigma_i$ (when $\sigma_i=0$, with a small constant added to $\sigma_i$, all advantages are $0$). The on-policy GRPO gradient estimator is
$$
\hat g=\frac1{BG}\sum_{i=1}^{B}\sum_{j=1}^{G}A_{ij}\,\frac1{|y^{(i,j)}|}\sum_{t=1}^{|y^{(i,j)}|}\nabla_\theta\log\pi_\theta\bigl(y^{(i,j)}_t\mid x^{(i)},y^{(i,j)}_{<t}\bigr),
$$
used in a gradient-ascent step $\theta\leftarrow\theta+\alpha\hat g$. There is no learned value function (critic), unlike PPO: the group supplies the baseline.

:::

Two details change the expectation. Dividing by $\sigma_i$ makes each prompt's update about equally large but no longer ascends $J$ exactly; the factor $1/|y|$ gives tokens of long responses less weight than tokens of short ones. Variants drop one or both of them (Dr. GRPO uses a constant instead of $1/|y|$ and no division by $\sigma_i$), and reasoning about which is better is a part of the assignment.

::: {#exm-grpo-advantages .example name="Group of four"}

With $G=4$ and rewards $(1,0,0,1)$: $\mu=0.5$, $\sigma=0.5$, advantages $(+1,-1,-1,+1)$. With rewards $(1,0,0,0)$: $\mu=0.25$, $\sigma=0.43$, advantages $(+1.73,-0.58,-0.58,-0.58)$: the rare success gets a large push. With rewards $(1,1,1,1)$ or $(0,0,0,0)$ every advantage is $0$ and the prompt gives no update: it is too easy or too hard.

:::

::: {#def-clipped-surrogate .definition name="Off-policy steps and the token-level clipped objective" related="def-ppo"}

To take several gradient steps on one batch of samples drawn from an older policy $\pi_0$, the token log-probability gradients are reweighted by the token-level importance ratio $w_t=\pi_\theta(y_t\mid x,y_{<t})/\pi_0(y_t\mid x,y_{<t})$ (not the sequence-level ratio $\prod_tw_t$, whose variance grows exponentially with the response length). The PPO/GRPO *clipped* objective of one response is
$$
\frac1{|y|}\sum_t\min\bigl(A\,w_t,\ A\,\operatorname{clip}(w_t,1-\varepsilon,1+\varepsilon)\bigr),
$$
where $\operatorname{clip}(w,1-\varepsilon,1+\varepsilon)=\min(\max(w,1-\varepsilon),1+\varepsilon)$. Equivalently, it is $\min(w_t,1+\varepsilon)A$ if $A\ge0$ and $\max(w_t,1-\varepsilon)A$ if $A<0$.

:::

::: {#prp-clip-gradient-mask .proposition name="Clipping stops the gradient"}

The gradient of the clipped objective is the token-weighted estimator $A\,w_t\nabla\log\pi_\theta(y_t\mid\cdots)$ multiplied by the mask $\mathbf 1\{w_t<1+\varepsilon\}$ if $A\ge0$ and $\mathbf 1\{w_t>1-\varepsilon\}$ if $A<0$. A token whose probability has already been raised by a factor $1+\varepsilon$ (positive advantage), or lowered by $1-\varepsilon$ (negative advantage), gives no further gradient.

:::

::: {.proof}

1. For $A\ge0$ the objective is $A\min(w_t,1+\varepsilon)$. If $w_t<1+\varepsilon$ it equals $Aw_t$, with gradient $A\,w_t\nabla\log\pi_\theta$ since $\nabla w_t=w_t\nabla\log\pi_\theta$. If $w_t\ge1+\varepsilon$ it is the constant $A(1+\varepsilon)$ with zero gradient.

2. For $A<0$ the objective is $A\max(w_t,1-\varepsilon)$, which is $Aw_t$ if $w_t>1-\varepsilon$ and constant otherwise.

:::

Token-level reweighting is biased (the prefix and the suffix of a response come from the stale policy), more so the farther $\pi_\theta$ moves from $\pi_0$, which is why the ratio is clipped and why few steps per batch are taken.

::: {#prp-kl-estimator .proposition name="A non-negative estimator of the KL penalty"}

If $x\sim p$ then $\mathbb E_p\bigl[\tfrac qp-\log\tfrac qp-1\bigr]=\mathrm{KL}(p\,\|\,q)$, and the quantity inside is non-negative for every $x$.

:::

::: {.proof}

1. $\mathbb E_p[q/p]=\sum_xp(x)q(x)/p(x)=1$ (where $p>0$), so the expectation is $\mathbb E_p[-\log(q/p)]=\mathrm{KL}(p\,\|\,q)$.

2. For $u>0$, $u-\log u-1\ge0$ with equality only at $u=1$ (the tangent line of $\log$ at $1$ lies above it).

:::

An explicit KL penalty to the initial model (as in @def-rlhf) can be added with this per-sample estimator, to teach a new capability without forgetting old ones. The loop of generating responses, scoring them, computing advantages and updating makes RL systems more complex than pretraining: inference (@def-kv-cache) is part of every step and several models (policy, reference, sometimes a reward model) must be held.

::: {#fig-grpo-and-reasoning-rl-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (x) at (0,0) {prompt $x$};
\node[hl box] (y) at (3.4,0) {$G$ responses $y_j\sim\pi_\theta$};
\node[box] (r) at (7.0,0) {rewards $r_j$ (verified)};
\node[box] (a) at (10.6,0) {$A_j=\frac{r_j-\mu}{\sigma}$};
\node[hl box] (u) at (13.8,0) {update $\theta$};
\draw[map] (x) -- (y); \draw[map] (y) -- (r); \draw[map] (r) -- (a); \draw[map] (a) -- (u);
\end{tikzpicture}
\end{center}
```

One GRPO step: sample a group of responses per prompt, verify them, turn the rewards into group-relative advantages and update the policy

:::
