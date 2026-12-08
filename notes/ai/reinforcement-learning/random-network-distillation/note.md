---
title: "Random Network Distillation"
sources: [res-cs285-homework-exploration-and-offline-rl]
requires: [ai/reinforcement-learning/exploration, ai/reinforcement-learning/deep-q-networks]
status: draft
---

<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 5 (the RND section), in our own wording. -->

Exploration functions (@def-exploration-function) need visit counts, which a table provides but a neural network over images or continuous states does not. A common replacement is a bonus given by how badly a learned model predicts something about the state, because poor prediction marks unfamiliar states.

::: {#def-rnd .definition name="Random network distillation (RND)"}

Let $f^*_\theta(s')$ be a fixed, randomly initialized vector-valued network, the *target*, and train a second network $\hat f_\phi$ on the transitions $(s,a,s')$ of the replay buffer $\mathcal{D}$:
$$
\phi^*=\arg\min_\phi\ \mathbb{E}_{(s,a,s')\sim\mathcal{D}}\bigl[\mathcal{E}_\phi(s')\bigr],\qquad\mathcal{E}_\phi(s')=\|\hat f_\phi(s')-f^*_\theta(s')\|.
$$
The error $\mathcal{E}_\phi(s')$ is the exploration bonus. The agent keeps two critics, $Q_R$ for the return under the true reward and $Q_{\mathcal{E}}$ for the return under the bonus, and explores by acting greedily with respect to $Q_{\mathcal{E}}$. The bonus is normalized before it is used, since its scale varies strongly between states.

:::

The target is random and never trained, so the prediction problem is deterministic: the error can in principle reach zero on every state, and it stays high only where $\hat f_\phi$ has not been trained. States similar to those in the buffer have small error and new ones large error. The bonus therefore decays as a region is visited, as an exploration function does, and the first phase of exploration only fills the buffer with this policy, after which offline methods (@def-cql, @def-iql) can learn from the collected data.
