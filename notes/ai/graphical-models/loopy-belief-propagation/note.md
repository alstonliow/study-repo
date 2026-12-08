---
title: "Loopy Belief Propagation"
sources: [cs228-4]
requires: [ai/graphical-models/junction-tree]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Junction tree algorithm", loopy belief propagation part, in our own wording. -->

When no junction tree has small clusters, or an approximate answer is enough, the message rule can be applied on the graph as it is, loops included.

::: {#def-loopy-bp .definition name="Loopy belief propagation"}

In a pairwise MRF with loops, initialise all messages to the constant $1$ (uniform) and repeat, for a fixed number of rounds or until the messages stop changing,
$$
m^{t+1}_{i\to j}(x_j)=\sum_{x_i}\phi_i(x_i)\,\phi_{ij}(x_i,x_j)\prod_{\ell\in N(i)\setminus j}m^{t}_{\ell\to i}(x_i),
$$
and read off the approximate beliefs $b_i(x_i)\propto\phi_i(x_i)\prod_{\ell\in N(i)}m_{\ell\to i}(x_i)$.

:::

On a tree this reduces to @def-sum-product and converges after a number of rounds equal to the diameter. On a graph with cycles the messages can oscillate or converge to wrong marginals, since a message reaches its sender again after a loop and evidence is counted twice; in practice it often works well, and it is used in decoding (LDPC codes) and vision. Its fixed points can be characterised as stationary points of a variational objective, the Bethe free energy; this connects it to @sec-ai-graphical-models-mean-field-inference.
