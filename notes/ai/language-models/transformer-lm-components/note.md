---
title: "Modern Transformer LM Components: RMSNorm, SwiGLU and RoPE"
sources: [cs336a-1]
requires: [ai/sequence-models/attention-and-transformers]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336, Assignment 1 handout (Spring 2026; section 3.4: pre-norm block, RMSNorm, SwiGLU feed-forward network, rotary position embeddings), in our own wording; the scale-invariance and parameter-count propositions, the relative-position theorem with its proof and the numerical check are our own. 2026-12-29: head width in RoPE, forward pass, initialization (same handout) and the run in example.md added. The pre-norm block itself is in ai/sequence-models/attention-and-transformers (@def-transformer-block). -->

The transformer of @def-transformer-block is the 2017 design. Language models such as LLaMA, Llama 3 and Qwen 2.5 keep its pre-norm skeleton and change three components: the normalization, the feed-forward network and the way positions enter. Most of them also drop the bias terms of the linear layers. This note defines the three components and then puts the whole model together.

::: {#def-rmsnorm .definition name="Root mean square layer normalization (RMSNorm)"}

For an activation vector $a\in\mathbb R^{d}$ and a learned gain $g\in\mathbb R^{d}$,
$$
\operatorname{RMSNorm}(a)_i=\frac{a_i}{\operatorname{RMS}(a)}\,g_i,\qquad \operatorname{RMS}(a)=\sqrt{\frac1d\sum_{j=1}^{d}a_j^2+\varepsilon},
$$
with a small constant $\varepsilon$, often $10^{-5}$. It replaces layer normalization (@def-layer-normalization): there is no mean subtraction and no bias, only a rescaling.

:::

::: {#prp-rmsnorm-scale-invariance .proposition name="RMSNorm ignores the scale of its input"}

If $\varepsilon=0$, then $\operatorname{RMSNorm}(ca)=\operatorname{RMSNorm}(a)$ for every $c>0$, and the unscaled output $a/\operatorname{RMS}(a)$ has root mean square $1$.

:::

::: {.proof}

1. With $\varepsilon=0$, $\operatorname{RMS}(ca)=\sqrt{c^2\frac1d\sum_ja_j^2}=c\operatorname{RMS}(a)$, so $ca_i/\operatorname{RMS}(ca)=a_i/\operatorname{RMS}(a)$.

2. The mean square of $a_i/\operatorname{RMS}(a)$ is $\frac1d\sum_ia_i^2/\operatorname{RMS}(a)^2=1$.

:::

Squaring can overflow in half precision, so implementations compute the normalization in float32 and cast the result back.

::: {#def-swiglu .definition name="SiLU, GLU and the SwiGLU feed-forward network"}

The *SiLU* (Swish) activation is $\operatorname{SiLU}(x)=x\,\sigma(x)=x/(1+e^{-x})$, a smooth relative of $\max(0,x)$. A *gated linear unit* multiplies a sigmoid-gated linear map elementwise with another linear map, $\operatorname{GLU}(x)=\sigma(W_1x)\odot W_2x$. The *SwiGLU* feed-forward network combines them, with $W_1,W_3\in\mathbb R^{d_{\text{ff}}\times d}$ and $W_2\in\mathbb R^{d\times d_{\text{ff}}}$:
$$
\operatorname{FFN}(x)=W_2\bigl(\operatorname{SiLU}(W_1x)\odot W_3x\bigr).
$$
Compared with the GLU, SiLU takes the place of the sigmoid, $W_3x$ is the other factor, and $W_2$ maps back to width $d$.

:::

::: {#prp-swiglu-width .proposition name="The width $d_{\text{ff}}=\tfrac83d$"}

The original feed-forward network $W_2\operatorname{ReLU}(W_1x)$ with inner width $4d$ has $2\cdot d\cdot4d=8d^2$ parameters. SwiGLU has three matrices, so $3d\,d_{\text{ff}}$ parameters, which equals $8d^2$ exactly when $d_{\text{ff}}=\tfrac83d$. In practice $d_{\text{ff}}$ is rounded to a multiple of $64$ for hardware efficiency.

:::

::: {.proof}

1. The two matrices of the original network have $4d\cdot d$ entries each, $8d^2$ in all.

2. Setting $3d\,d_{\text{ff}}=8d^2$ gives $d_{\text{ff}}=\tfrac83d$.

3. For $d=1600$, $\tfrac83d=4266.7$, and the nearest multiple of $64$ is $4288$.

:::

The gating gives the gradient a path that is linear in the other branch; the evidence for SwiGLU is empirical, and its proposer wrote that the reason for its success is unknown.

::: {#def-rope .definition name="Rotary position embedding (RoPE)"}

RoPE acts on the queries and keys of one attention head. Let their length $d_h=d/h$ be even, and let $\Theta>0$ be a constant, usually $10^4$. For a position $i=0,1,2,\dots$ let $R^i$ be the block-diagonal $d_h\times d_h$ matrix with $2\times2$ rotation blocks
$$
R^i_k=\begin{pmatrix}\cos\theta_{i,k}&-\sin\theta_{i,k}\\ \sin\theta_{i,k}&\cos\theta_{i,k}\end{pmatrix},\qquad \theta_{i,k}=i\,\Theta^{-(2k-2)/d_h},\quad k=1,\dots,d_h/2 .
$$
Block $k$ acts on the coordinates $2k-1$ and $2k$. RoPE rotates the query and key at position $i$ before their dot product: $q'^{(i)}=R^iq^{(i)}$ and $k'^{(i)}=R^ik^{(i)}$. The values are not rotated. It has no learned parameters; the sines and cosines are computed once and shared by all layers.

:::

::: {#thm-rope-relative .theorem name="RoPE scores depend on relative position"}

For queries and keys $q,k\in\mathbb R^{d_h}$ at positions $i$ and $j$, the attention score is
$$
\bigl(R^iq\bigr)^{\mathsf T}\bigl(R^jk\bigr)=q^{\mathsf T}R^{\,j-i}k,
$$
so it depends on the positions only through $j-i$.

:::

::: {.proof}

1. A rotation matrix is orthogonal and rotations about the same point compose by adding angles: for angles $\alpha,\beta$, $\operatorname{Rot}(\alpha)^{\mathsf T}\operatorname{Rot}(\beta)=\operatorname{Rot}(-\alpha)\operatorname{Rot}(\beta)=\operatorname{Rot}(\beta-\alpha)$.

2. In each block $\theta_{i,k}=i\,\omega_k$ with $\omega_k=\Theta^{-(2k-2)/d_h}$, so $(R^i_k)^{\mathsf T}R^j_k=R^{j-i}_k$.

3. The matrices $R^i$ are block diagonal with the same block structure, so $(R^i)^{\mathsf T}R^j=R^{j-i}$.

4. Hence $(R^iq)^{\mathsf T}(R^jk)=q^{\mathsf T}(R^i)^{\mathsf T}R^jk=q^{\mathsf T}R^{j-i}k$.

:::

Rotating a vector does not change its length, so RoPE changes only the angle between query and key, in $d_h/2$ planes with frequencies $\omega_k$ from $1$ down to about $1/\Theta$. Unlike the sinusoidal encoding (@def-sinusoidal-positional-encoding), which is added to the input once, RoPE is applied to queries and keys in every layer.

::: {#fig-transformer-lm-components-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (-2.4,0) -- (2.4,0);
\draw[faint] (0,-0.4) -- (0,2.4);
\draw[map] (0,0) -- (2.0,0.0);
\node[lab] at (2.5,-0.2) {$q$};
\draw[map, hl] (0,0) -- (1.732,1.0);
\node[lab] at (2.0,1.2) {$R^{i}q$};
\draw[map, hl] (0,0) -- (1.0,1.732);
\node[lab] at (1.2,2.0) {$R^{i+1}q$};
\draw[faint] (0.8,0) arc (0:30:0.8);
\node[lab] at (1.15,0.3) {$\omega_k$};
\node[lab] at (6.2,1.2) {one plane of $q$: each step of position rotates by $\omega_k$};
\end{tikzpicture}
\end{center}
```

RoPE rotates each pair of coordinates by an angle proportional to the position. The angle between $R^iq$ and $R^jk$ differs from the angle between $q$ and $k$ by $(j-i)\omega_k$, which is why only the offset matters (here positions $i=1$ and $i+1=2$, $\omega_k=30^\circ$)

:::

::: {#exm-rope-numeric .example name="The same offset, the same score"}

Take $d_h=4$ and $\Theta=100$, so the two blocks turn by $\omega_1=1$ and $\omega_2=0.1$ per position. Let $q=k=(1,0,1,0)$.

1. At position $i$ the rotated vector is $(\cos i,\sin i,\cos0.1i,\sin0.1i)$.
2. The score of positions $2$ and $1$ is $\cos1+\cos0.1=0.5403+0.9950=1.5353$. Positions $7$ and $6$ give the same. Without an offset the score is $2$.

If the width $d$ of the whole model is used in the exponent by mistake, the angles change but no shape does, so the program still runs. With $d=8$ and two heads, $\omega_2$ would be $100^{-2/8}=0.316$ instead of $0.1$.

:::

## The whole model

A batch holds $B$ sequences of $T$ token indices. Vectors are stored as rows, so a matrix that is written as $Wx$ above is applied to a whole batch as $XW^{\mathsf T}$. The only learned table is the embedding $E\in\mathbb R^{V\times d}$; there are no position vectors, because RoPE brings the positions in.

```{=latex}
\begin{algorithm}
\caption{Transformer language model, forward pass}
\begin{algorithmic}
\INPUT Token indices $t$ of shape $(B,T)$
\OUTPUT Logits of shape $(B,T,V)$
\STATE $X\gets$ the rows $E[t]$ \COMMENT{$(B,T,d)$}
\FOR{each layer}
    \STATE $Y\gets\mathrm{RMSNorm}(X)$
    \STATE $Q\gets YW_Q^{\mathsf T}$; $K\gets YW_K^{\mathsf T}$; $M\gets YW_V^{\mathsf T}$
    \STATE cut the last axis of $Q,K,M$ into $h$ heads
    \STATE rotate the rows of $Q$ and $K$ by position
    \STATE $S\gets QK^{\mathsf T}/\sqrt{d_h}$ \COMMENT{$(B,h,T,T)$}
    \STATE $S_{ij}\gets-\infty$ for all $j>i$
    \STATE $O\gets\mathrm{softmax}(S)\,M$ \COMMENT{over $j$}
    \STATE join the heads of $O$ \COMMENT{$(B,T,d)$}
    \STATE $X\gets X+OW_O^{\mathsf T}$
    \STATE $X\gets X+\mathrm{FFN}(\mathrm{RMSNorm}(X))$
\ENDFOR
\RETURN $\mathrm{RMSNorm}(X)\,W_U^{\mathsf T}$
\end{algorithmic}
\end{algorithm}
```

After the cut, $Q$, $K$ and $M$ have shape $(B,h,T,d_h)$: the axis of the heads stands before the axis of the positions, so that every head gets its own $T\times T$ matrix of scores. Every layer has its own matrices and its own two gains, and one more RMSNorm stands before the output matrix $W_U\in\mathbb R^{V\times d}$. Some models use $W_U=E$ (*tied* weights), which saves $Vd$ parameters.

*Initialization.* CS336 draws a $d_{\text{out}}\times d_{\text{in}}$ matrix from a normal distribution with mean $0$ and variance $2/(d_{\text{in}}+d_{\text{out}})$, and cuts it off at three standard deviations. The embeddings have variance $1$ and the same kind of cut, and all RMSNorm gains start at $1$.

@exm-transformer-lm-components-run follows three tokens through one small layer, with every intermediate number, to compare with a program of your own.
