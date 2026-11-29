
::: {.problem #prob-cs224na-3-q4 origin="external" source="cs224na-3-q4"}
Position embeddings are an important component of the Transformer architecture, allowing the model to differentiate between tokens based on their position in the sequence. Recall that the crucial components of the Transformer architecture are the self-attention layer and the feed-forward neural network layer. Given an input tensor $X\in\mathbb{R}^{T\times d}$, where $T$ is the sequence length and $d$ is the hidden dimension, the self-attention layer computes the following:
$$Q=XW_Q,\quad K=XW_K,\quad V=XW_V,\qquad H=\mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt d}\right)V,$$
where $W_Q,W_K,W_V\in\mathbb{R}^{d\times d}$ are weight matrices, and $H\in\mathbb{R}^{T\times d}$ is the output. Next, the feed-forward layer applies the following transformation:
$$Z=\mathrm{ReLU}(HW_1+\mathbf{1}\cdot\mathbf{b}_1)W_2+\mathbf{1}\cdot\mathbf{b}_2,$$
where $W_1,W_2\in\mathbb{R}^{d\times d}$ and $\mathbf{b}_1,\mathbf{b}_2\in\mathbb{R}^{1\times d}$ are weights and biases; $\mathbf{1}\in\mathbb{R}^{T\times1}$ is a vector of ones (the outer product with $\mathbf{1}$ represents a broadcasting operation and makes the feed-forward network notation mathematically sound); and $Z\in\mathbb{R}^{T\times d}$ is the final output. (Note that we have omitted some details of the Transformer architecture for simplicity.)

(a) *Permuting the input.*

i. Suppose we permute the input sequence $X$ such that the tokens are shuffled randomly. This can be represented as multiplication by a permutation matrix $P\in\mathbb{R}^{T\times T}$, i.e. $X_{\text{perm}}=PX$. Show that the output $Z_{\text{perm}}$ for the permuted input $X_{\text{perm}}$ will be $Z_{\text{perm}}=PZ$. You are given that for any permutation matrix $P$ and any matrix $A$, the following hold: $\mathrm{softmax}(PAP^\top)=P\,\mathrm{softmax}(A)P^\top$ and $\mathrm{ReLU}(PA)=P\,\mathrm{ReLU}(A)$.

ii. Think about the implications of the result you derived in part i. Explain why this property of the Transformer model could be problematic when processing text.

(b) Position embeddings are vectors that encode the position of each token in the sequence. They are added to the input word embeddings before feeding them into the Transformer. One approach is to generate position embedding using a fixed function of the position and the dimension of the embedding. If the input word embeddings are $X\in\mathbb{R}^{T\times d}$, the position embeddings $\Phi\in\mathbb{R}^{T\times d}$ are generated as follows:
$$\Phi_{(t,2i)}=\sin\!\bigl(t/10000^{2i/d}\bigr),\qquad\Phi_{(t,2i+1)}=\cos\!\bigl(t/10000^{2i/d}\bigr),$$
where $t\in\{0,1,\dots,T-1\}$ and $i\in\{0,1,\dots,d/2-1\}$ ($d$ is assumed even, which is typically the case for most models). Specifically, the position embeddings are added to the input word embeddings: $X_{\text{pos}}=X+\Phi$.

i. Do you think the position embeddings will help the issue you identified in part (a)? If yes, explain how and if not, explain why not.

ii. Can the position embeddings for two different tokens in the input sequence be the same? If yes, provide an example. If not, explain why not.
:::
