---
title: "GRPO and Reinforcement Learning with Verifiable Rewards"
sources: [cs336a-5, cs336-17, cs221-12]
requires: [ai/language-models/direct-preference-optimization, ai/reinforcement-learning/proximal-policy-optimization]
aliases: [ai/language-models/grpo-and-reasoning-rl]   # old ids (moved)
status: draft
---

<!-- 2027-01-01: def-grpo-variants (definitions only) from sections 5 and 6 of the Assignment 5 handout, and the remark on the sample standard deviation from its section 4.1.6, in our own wording. -->

<!-- Merged 2026-12-03 (owner decision, one-best-version rule): the GRPO and PPO definitions live in def-grpo and def-ppo (improving-policy-gradient); the blocks def-grpo-estimator and def-clipped-surrogate of this note were removed and their content moved there or into the paragraphs below. This note keeps the new results: the factor (G-1)/G of the group-mean baseline, the gradient mask of the clipped objective and the KL estimator.
     Added 2026-12-03 from Stanford CS336 Lecture 17 (Spring 2025: policy gradient for language models, baselines, GRPO) and the Assignment 5 handout (Spring 2026 version, section 4 on deriving GRPO and section 6 on importance reweighting and clipping), in our own wording; the examples and the KL-estimator proposition are our own. Further sections of the handout (RFT, Dr. GRPO, MaxRL variants, GSPO) are only mentioned. The REINFORCE theorem and baselines are in ai/reinforcement-learning/policy-gradient and improving-policy-gradient; this note applies them to a language model.
     2026-12-30: def-grpo, its algorithm (Stanford CS221 Lecture 12) and the comparison of the two baselines moved here from improving-policy-gradient. -->

How can a language model learn from a reward that a program computes, with no critic? Preference-based alignment (@def-rlhf, @def-dpo-loss) learns from human comparisons through a reward model. When correctness can be checked by a program, for instance the final answer of a mathematics problem, the reward can be read off directly: *reinforcement learning with verifiable rewards* (RLVR). It is the main tool for training models that reason at length.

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

With a binary reward and few correct samples the variance of the plain estimator is high, and a baseline reduces it. A language model offers a natural one: several responses to the same prompt.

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

The factor comes from $r_i$ being part of its own baseline. The mean of the *other* $G-1$ responses, $\frac1{G-1}\sum_{j\ne i}r_j$, does not depend on response $i$, so as a baseline it keeps the estimate unbiased with no factor (@lem-baseline).

::: {#def-grpo .definition name="Group-relative advantages (GRPO)"}

*Group relative policy optimization* (GRPO) estimates advantages without a critic, by sampling the same state several times. For a prompt $x$, sample $G$ responses with rewards $r_1,\dots,r_G$, mean $\mu$ and standard deviation $\sigma$ (dividing by $G$). The *group advantage* of response $i$ is $A_i=(r_i-\mu)/\sigma$, and $0$ for all if $\sigma=0$. Every token of response $y_i$ gets credit $A_i$:

$$
\begin{aligned}
\theta\gets{}&\theta+\frac\eta G\sum_{i=1}^{G}A_i\\
&\quad\times\sum_t\nabla_\theta\log\pi_\theta(y_{i,t}\mid x,y_{i,<t}).
\end{aligned}
$$

:::

The programs of the Stanford CS336 assignment differ in two details. They take the sample standard deviation (divide by $G-1$, as `torch.std` does), and they compute $(r-\mu)/(\sigma+\delta)$ with a small $\delta$. Rewards $(1,0,0,1)$ then give $\pm0.866$ instead of $\pm1$, and $(1,0,0,0)$ gives $(1.5,-0.5,-0.5,-0.5)$.

```{=latex}
\begin{algorithm}
\caption{Policy gradient with group-relative advantages}
\begin{algorithmic}
\INPUT Prompts, $\pi_\theta$, reward $r$, group size $G$, rate $\eta$
\OUTPUT Parameters $\theta$
\FOR{each prompt $x$}
    \STATE sample $y_1,\dots,y_G\sim\pi_\theta(\cdot\mid x)$
    \STATE $r_i\gets r(y_i\mid x)$
    \STATE $\mu,\sigma\gets$ mean, standard deviation of the $r_i$
    \STATE $A_i\gets(r_i-\mu)/\sigma$, or $0$ if $\sigma=0$
    \STATE $g\gets\sum_iA_i\sum_t\nabla_\theta\log\pi_\theta(y_{i,t}\mid x,y_{i,<t})$
    \STATE $\theta\gets\theta+\eta\,g/G$
\ENDFOR
\RETURN $\theta$
\end{algorithmic}
\end{algorithm}
```

GRPO as published, and as in the CS336 handout, also divides the token sum of each response by its length $|y|$ and averages over a batch of prompts (@def-grpo-variants). It has no learned value function (critic), unlike PPO (@def-ppo). Neither the division by $\sigma$ nor the one by $|y|$ comes from @prp-sequence-policy-gradient, so the update is no longer an estimate of the gradient of $J$.

::: {#exm-grpo-advantages .example name="Group of four"}

With $G=4$ and rewards $(1,0,0,1)$: $\mu=0.5$, $\sigma=0.5$, advantages $(+1,-1,-1,+1)$. With rewards $(1,0,0,0)$: $\mu=0.25$, $\sigma=0.43$, advantages $(+1.73,-0.58,-0.58,-0.58)$: the rare success gets a large push. With rewards $(1,1,1,1)$ or $(0,0,0,0)$ every advantage is $0$ and the prompt gives no update. One full update on a toy model, with the clipped and the sequence-level variants below, is computed in @exm-grpo-and-reasoning-rl-one-step.

:::

To take several gradient steps on one batch of samples drawn from an older policy $\pi_0$, the gradients are reweighted by the *token-level* importance ratio $w_t=\pi_\theta(y_t\mid x,y_{<t})/\pi_0(y_t\mid x,y_{<t})$, not the sequence-level ratio $\prod_tw_t$, whose variance grows exponentially with the response length, and the ratio is clipped as in @def-ppo. Full GRPO clips the update in this way and also penalises moving far from the original model. With the advantage $A$ of the response, the clipped objective is
$$
\frac1{|y|}\sum_t\min\bigl(A\,w_t,\ A\operatorname{clip}(w_t,1-\varepsilon,1+\varepsilon)\bigr).
$$

::: {#prp-clip-gradient-mask .proposition name="Clipping stops the gradient"}

The gradient of the clipped objective is $\frac1{|y|}\sum_t$ of the terms $A\,w_t\nabla\log\pi_\theta(y_t\mid\cdots)$, each multiplied by the mask $\mathbf 1\{w_t<1+\varepsilon\}$ if $A\ge0$ and $\mathbf 1\{w_t>1-\varepsilon\}$ if $A<0$. A token whose probability has already been raised by a factor $1+\varepsilon$ (positive advantage), or lowered by $1-\varepsilon$ (negative advantage), gives no further gradient.

:::

::: {.proof}

1. For $A\ge0$ the objective is $A\min(w_t,1+\varepsilon)$. If $w_t<1+\varepsilon$ it equals $Aw_t$, with gradient $A\,w_t\nabla\log\pi_\theta$ since $\nabla w_t=w_t\nabla\log\pi_\theta$. If $w_t\ge1+\varepsilon$ it is the constant $A(1+\varepsilon)$ with zero gradient.

2. For $A<0$ the objective is $A\max(w_t,1-\varepsilon)$, which is $Aw_t$ if $w_t>1-\varepsilon$ and constant otherwise.

:::

Token-level reweighting is biased (the prefix and the suffix of a response come from the stale policy), more so the farther $\pi_\theta$ moves from $\pi_0$, which is why the ratio is clipped and why few steps per batch are taken.

The CS336 assignment compares estimators that differ in the weight of a response, the averaging of tokens and the correction for stale samples.

::: {#def-grpo-variants .definition name="Variants of the estimator"}

Let response $y_{ij}$ ($G$ for each of $B$ prompts $x_i$) have $L_{ij}$ tokens, reward $r_{ij}$, group mean $\mu_i$ and sample standard deviation $\sigma_i$. Let $\ell_{ijt}$ be the log-probability $\log\pi_\theta$ of its token $t$. Each token of the response gets the weight $a_{ij}$:

| method | weight $a_{ij}$ |
|---|---|
| GRPO | $(r_{ij}-\mu_i)/(\sigma_i+\delta)$ |
| Dr. GRPO | $r_{ij}-\mu_i$ |
| MaxRL | $(r_{ij}-\mu_i)/(\mu_i+\delta)$ |
| RFT (rejection fine-tuning) | $r_{ij}$ |

The objective averages either with *sequence normalisation* or with *constant normalisation* by a number $Z$ that does not depend on the batch:
$$
\begin{aligned}
J_{\text{seq}}&=\frac1{BG}\sum_{i,j}\frac1{L_{ij}}\sum_ta_{ij}\,\ell_{ijt},\\
J_{\text{const}}&=\frac1Z\sum_{i,j}\sum_ta_{ij}\,\ell_{ijt}.
\end{aligned}
$$
GRPO uses the first. To compare the four methods, the assignment runs all of them with the second.

For stale samples, with the token ratios $w_t$ from above, the token term $a\,\ell_t$ is replaced by $a\,w_t$ (*unclipped*) or by $\min\bigl(a\,w_t,\ a\operatorname{clip}(w_t,1-\varepsilon,1+\varepsilon)\bigr)$ (*clipped*). *GSPO* uses one ratio per response, the geometric mean $s=\bigl(\prod_tw_t\bigr)^{1/L}$, and one term per response with no sum over tokens:
$$
\frac1{BG}\sum_{i,j}\min\bigl(a_{ij}s_{ij},\ a_{ij}\operatorname{clip}(s_{ij},1-\varepsilon,1+\varepsilon)\bigr).
$$
In every case the loss to minimise is minus the objective.

:::

::: {#prp-kl-estimator .proposition name="A non-negative estimator of the KL penalty"}

Let $p,q$ be distributions with $p(x)>0$ exactly where $q(x)>0$. If $x\sim p$ then $\mathbb E_p\bigl[\tfrac qp-\log\tfrac qp-1\bigr]=\mathrm{KL}(p\,\|\,q)$, and the quantity inside is non-negative for every $x$.

:::

::: {.proof}

1. $\mathbb E_p[q/p]=\sum_{p(x)>0}q(x)=1$, so the expectation is $\mathbb E_p[-\log(q/p)]=\mathrm{KL}(p\,\|\,q)$.

2. For $u>0$, $u-\log u-1\ge0$ with equality only at $u=1$ (the tangent line of $\log$ at $1$ lies above it).

:::

An explicit KL penalty to the initial model (as in @def-rlhf) lets the model learn a new capability without forgetting old ones. Take $p=\pi_\theta$, the policy that is sampled, and $q=\pi_{\text{ref}}$, and subtract the per-sample value times a weight $\beta>0$ from the objective. The proposition is about the value only. Differentiating $\tfrac qp-\log\tfrac qp-1$ at fixed samples gives, in expectation, the gradient of the reverse divergence $\mathrm{KL}(q\,\|\,p)$.

The loop of generating responses, scoring them, computing advantages and updating makes RL systems more complex than pretraining: inference (@def-kv-cache) is part of every step and several models (policy, reference, sometimes a reward model) must be held.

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
