<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs224na-3-q4" status="draft"}
**(a)** i.

1. The queries, keys and values of the permuted input are $Q_{\text{perm}}=PXW_Q=PQ$, $K_{\text{perm}}=PK$ and $V_{\text{perm}}=PV$.

2. With the softmax identity given and $P^\top P=I$,
$$\begin{aligned}
H_{\text{perm}}&=\mathrm{softmax}\Big(\frac{PQK^\top P^\top}{\sqrt d}\Big)PV\\
&=P\,\mathrm{softmax}\Big(\frac{QK^\top}{\sqrt d}\Big)P^\top PV=PH .
\end{aligned}$$

3. Permuting a vector of ones changes nothing, $P\mathbf 1=\mathbf 1$, so $\mathbf 1\mathbf b_1=P\mathbf 1\mathbf b_1$ and the same for $\mathbf b_2$.

4. With the ReLU identity,
$$\begin{aligned}
Z_{\text{perm}}&=\mathrm{ReLU}(PHW_1+\mathbf 1\mathbf b_1)\,W_2+\mathbf 1\mathbf b_2\\
&=P\,\mathrm{ReLU}(HW_1+\mathbf 1\mathbf b_1)\,W_2+P\mathbf 1\mathbf b_2=PZ .
\end{aligned}$$

ii. Each token gets the same output vector whatever order the words are in; only the order of the rows changes. A model built this way cannot tell "the dog bit the man" from "the man bit the dog", although word order carries the meaning (@prp-attention-permutation).

**(b)** i. Yes. The vector added at a row depends on the row's position, not on the token there. Shuffling the tokens now gives $PX+\Phi$, which is in general not $P(X+\Phi)$, so the outputs are no longer just a reordering: each token's representation depends on where it stands.

ii. No. If positions $t$ and $s$ had the same embedding, their first two entries, $\sin t,\cos t$ and $\sin s,\cos s$, would agree, so $t-s=2\pi m$ for an integer $m$. The left side is an integer and $\pi$ is irrational, so $m=0$ and $t=s$ (@prp-sinusoidal-distinct).
:::
