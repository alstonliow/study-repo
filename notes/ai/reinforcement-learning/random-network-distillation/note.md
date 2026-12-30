---
title: "Random Network Distillation"
sources: [res-cs285-homework-exploration-and-offline-rl]
requires: [ai/reinforcement-learning/exploration, ai/reinforcement-learning/deep-q-networks]
status: draft
---

<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 5 (the RND section), in our own wording. -->

<!-- Repaired 2026-12-30: the two critics marked as the homework's variant, the steps of a program added (our own wording of the same section). -->

Exploration functions (@def-exploration-function) need visit counts. A table gives them, but a network that reads images or continuous states does not. What can stand in for "I have rarely been here"? A common answer: train a model to predict something about the state, and call the state unfamiliar where the prediction is poor.

::: {#def-rnd .definition name="Random network distillation (RND)"}

Let $f^*_\theta$ be a network with vector output, randomly initialised and then never trained, the *target*. A second network $\hat f_\phi$, initialised independently, is trained to copy it on the next states $s'$ of the replay buffer $\mathcal{D}$:

$$
\begin{gathered}
\mathcal{E}_\phi(s')=\|\hat f_\phi(s')-f^*_\theta(s')\|,\\
\phi^*=\arg\min_\phi\ \mathbb{E}_{(s,a,s')\sim\mathcal{D}}\bigl[\mathcal{E}_\phi(s')\bigr].
\end{gathered}
$$

The error $\mathcal{E}_\phi(s')$ is the *exploration bonus*.

:::

The target is a fixed deterministic function, so a large enough $\hat f_\phi$ can copy it exactly. The error therefore stays high mainly where $\hat f_\phi$ has not been trained: it is small near states in the buffer and larger on new ones. So the bonus of a region falls as the region is visited, much as an exploration function does.

The bonus is used as a reward. In the form used here (CS285 homework 5) the agent keeps two critics, $Q_R$ for the true reward and $Q_{\mathcal{E}}$ for the bonus, and explores by acting greedily with respect to $Q_{\mathcal{E}}$. The usual alternative adds the bonus to the reward, $r+\beta\,\mathcal{E}_\phi(s')$ with a weight $\beta>0$.

The size of the error differs widely between states and changes during training. It is therefore normalised first; usual programs divide it by a running standard deviation of the errors seen so far.

One step of the program, in the two-critic form:

1. take $a=\arg\max_aQ_{\mathcal{E}}(s,a)$ and store $(s,a,r,s',d)$ in $\mathcal{D}$, with $d$ saying whether $s'$ is terminal;
2. sample a batch from $\mathcal{D}$ and compute the errors $e_i=\mathcal{E}_\phi(s'_i)$;
3. take a gradient step in $\phi$ on the mean of the $e_i$;
4. take a DQN step (@sec-ai-reinforcement-learning-deep-q-networks) on $Q_{\mathcal{E}}$ with the normalised $e_i$ as rewards, held constant;
5. take a DQN step on $Q_R$ with the true rewards $r_i$.

The homework works in two phases: this exploration only collects data, and then offline methods (@def-cql, @def-iql) learn from the buffer.
