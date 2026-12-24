---
title: "Preference Data and Reward Models"
sources: [slp3-8.3]
requires: [ai/language-models/instruction-tuning]
status: draft
---

<!-- Repaired 2026-12-25 (learning path, AI stage 5): terms glossed, the derivative of the pair loss added (our own computation). -->

<!-- Edited 2026-12-03 (owner decision, merge plan): symbols o_w, o_l, o unified to y_w, y_l, y to match def-rlhf; status draft.
     Added 2026-12-03 from SLP3 (3rd edition draft), section 8.3 (learning from preferences: preference data, the Bradley-Terry model, learning a reward model), in our own wording; the derivation of the sigmoid from the log-odds and the numerical example are our own. The reinforcement-learning stage that uses the reward model is stated in def-rlhf (ai/language-models/language-models); SLP3 8.4.1 (PPO) is still marked "TBD" in the draft, so the policy-gradient stage is not expanded here. -->

Instruction tuning (@def-instruction-tuning) needs people who can write good answers. What can a model learn from people who can only judge answers? *Preferences* need only an opinion about the finished answers, which people can give consistently even about outputs they could not have produced themselves.

::: {#def-preference-data .definition name="Preference data"}

*Preference data* is a set of triples $(x,y_w,y_l)$: a prompt $x$ and two outputs sampled for it from a language model, where $y_w$ (*winner*, chosen) is preferred to $y_l$ (*loser*, rejected), written $y_w\succ y_l\mid x$. From a ranking of $N$ outputs one gets $\binom N2$ pairs, and from one chosen output among $N$ samples $N-1$ pairs.

:::

Preferences come from trained annotators (people paid to label data) comparing sampled outputs, from implicit signals such as the votes on answers on question-and-answer sites, or from a strong language model acting as annotator. An alternative to pairwise judgements is a scalar rating of each output along several aspects (helpfulness, honesty, correctness, verbosity), from which pairs are built by comparing averaged scores.

::: {#def-bradley-terry .definition name="Bradley–Terry model"}

The *Bradley–Terry model* explains a preference by a hidden real score $z$ for each output: the probability that $y_i$ is preferred to $y_j$ is the logistic function (@def-logistic-function) of the difference of scores,
$$
P(y_i\succ y_j\mid x)=\sigma(z_i-z_j)=\frac1{1+e^{-(z_i-z_j)}}.
$$

:::

The assumption is that of logistic regression: the log-odds (@def-odds) of $y_i\succ y_j$ is the score difference $\delta=z_i-z_j$. Then $e^{\delta}=P/(1-P)$, and solving for $P$ gives $P=1/(1+e^{-\delta})$. Equal scores give probability $\tfrac12$ (no preference), and the probability tends to $1$ or $0$ as the difference grows.

::: {#def-reward-model .definition name="Reward model"}

A *reward model* is a function $r_\varphi(x,y)\in\mathbb R$ that gives the score $z$ of the Bradley–Terry model to a prompt and an output, trained on preference data $D$ by minimising the binary cross-entropy
$$
\mathcal L_{\text{RM}}(\varphi)=-\mathbb E_{(x,y_w,y_l)\sim D}\Bigl[\log\sigma\bigl(r_\varphi(x,y_w)-r_\varphi(x,y_l)\bigr)\Bigr],
$$
the negative log-likelihood of the observed preferences. It is usually a pretrained language model whose output layer is replaced by one linear layer: from the last hidden vector of the prompt followed by the output it produces one number.

:::

To train it, run the model twice for each pair, on $(x,y_w)$ and on $(x,y_l)$, and let $\delta$ be the difference of the two rewards. The loss of the pair is $\ell=-\log\sigma(\delta)=\log(1+e^{-\delta})$, whose derivative is
$$
\ell'(\delta)=-\frac{e^{-\delta}}{1+e^{-\delta}}=-\bigl(1-\sigma(\delta)\bigr).
$$
So the gradient step raises the reward of the winner and lowers that of the loser by equal amounts, the more the less the model agreed with the preference; backpropagation carries these two numbers into $\varphi$.

::: {#exm-reward-model-loss .example name="The loss of one pair"}

Suppose $r_\varphi(x,y_w)=1.0$ and $r_\varphi(x,y_l)=0.2$. The margin is $0.8$, so the model gives the observed preference probability $\sigma(0.8)=0.69$ and the loss of this pair is $-\log0.69=0.37$. With equal rewards the probability is $\tfrac12$ and the loss is $\log2=0.69$; a margin that grows makes the loss tend to $0$. The derivative of the loss is $-0.31$ with respect to $r_\varphi(x,y_w)$ and $+0.31$ with respect to $r_\varphi(x,y_l)$. The loss depends only on the difference of rewards, so adding the same constant to all rewards of a prompt changes nothing.

:::

::: {#fig-reward-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (p) at (0,0) {prompt $x$ and sampled outputs};
\node[box] (a) at (5.2,0) {annotators rank or compare};
\node[hl box] (r) at (10.4,0) {reward model $r_\varphi(x,y)$};
\draw[map] (p) -- (a);
\draw[map] (a) -- (r);
\node[lab] at (5.2,-1.0) {loss $-\log\sigma(r_\varphi(x,y_w)-r_\varphi(x,y_l))$ on each chosen/rejected pair};
\end{tikzpicture}
\end{center}
```

Learning a reward model: pairs of outputs are compared by annotators, and the model is trained to give the chosen output the higher score

:::

Reward models are useful beyond alignment. In *best-of-$N$ sampling* one draws $N$ responses to a prompt and returns the one with the highest reward; reward models also select data for instruction tuning. The RLHF stage (@def-rlhf) trains the language model to get a high reward, using $r_\varphi$ in place of human judgement. In that setting the model being trained is called the *policy*, and a penalty (the relative entropy, or KL, to the starting model) keeps it near its starting point. The penalty is needed because the reward model is noisy: a policy free to maximise $r_\varphi$ finds outputs that score highly without being good.
