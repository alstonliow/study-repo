<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs336a-1-q18" status="draft"}
All counts use @prp-matmul-flops and @prp-transformer-flops, with $T=$ context length, $d=$ `d_model`, $L=$ `num_layers`, $V=$ vocabulary size.

**(a)**

1. Embedding and output projection: $2Vd=160{,}822{,}400$.

2. Per layer: $4d^2+3d\,d_{\text{ff}}+2d=10{,}240{,}000+20{,}582{,}400+3{,}200=30{,}825{,}600$, so $48$ layers have $1{,}479{,}628{,}800$.

3. With the final RMSNorm ($d=1600$) there are $N=1{,}640{,}452{,}800$ parameters. In float32 they take $4N\approx6.56$ GB ($6.11$ GiB).

**(b)** The matrix products are these ($d_h=d/h=64$).

| product | shapes | FLOPs, all layers |
|---|---|---|
| $Q,K,V$ projections (per layer) | three of $(T\times d)(d\times d)$ | $754{,}974{,}720{,}000$ |
| $QK^{\mathsf T}$ (per layer) | $h$ of $(T\times d_h)(d_h\times T)$ | $161{,}061{,}273{,}600$ |
| attention weights times $V$ (per layer) | $h$ of $(T\times T)(T\times d_h)$ | $161{,}061{,}273{,}600$ |
| output projection of attention (per layer) | $(T\times d)(d\times d)$ | $251{,}658{,}240{,}000$ |
| $W_1$, $W_3$ (per layer) | two of $(T\times d)(d\times d_{\text{ff}})$ | $1{,}348{,}888{,}166{,}400$ |
| $W_2$ (per layer) | $(T\times d_{\text{ff}})(d_{\text{ff}}\times d)$ | $674{,}444{,}083{,}200$ |
| output layer (once) | $(T\times d)(d\times V)$ | $164{,}682{,}137{,}600$ |

The total is $3{,}516{,}769{,}894{,}400\approx3.52\times10^{12}$ FLOPs.

**(c)** The SwiGLU networks need the most, $57.5\%$, followed by the four attention projections with $28.6\%$; the attention products take $9.2\%$ and the output layer $4.7\%$.

**(d)** With $d_{\text{ff}}$ the multiple of $64$ nearest to $\frac83d$, and $T=1024$:

| model | $d_{\text{ff}}$ | total FLOPs | SwiGLU | attention projections | attention products | output layer |
|---|---|---|---|---|---|---|
| small | $2048$ | $2.92\times10^{11}$ | $39.8\%$ | $19.9\%$ | $13.3\%$ | $27.1\%$ |
| medium | $2752$ | $8.30\times10^{11}$ | $50.1\%$ | $24.8\%$ | $12.4\%$ | $12.7\%$ |
| large | $3392$ | $1.77\times10^{12}$ | $54.3\%$ | $27.3\%$ | $10.9\%$ | $7.4\%$ |
| XL | $4288$ | $3.52\times10^{12}$ | $57.5\%$ | $28.6\%$ | $9.2\%$ | $4.7\%$ |

As the model grows, SwiGLU and the attention projections take a larger share, and the attention products and the output layer a smaller one: the first two grow like $Ld^2$, the attention products only like $Ld$, and the output layer does not grow with $L$ at all.

**(e)** With $T=16{,}384$ a forward pass costs $1.34\times10^{14}$ FLOPs, $38$ times as much for $16$ times as many tokens. The attention products, which grow like $T^2$, now dominate with $61.7\%$; SwiGLU falls to $24.2\%$, the attention projections to $12.1\%$ and the output layer to $2.0\%$.
:::

::: {.solution for="prob-cs336a-1-q22" status="draft"}
Write $B$ for the batch size, $T$ for the context length, $d$ for `d_model`, $h$ for `num_heads`, $L$ for `num_layers` and $V$ for `vocab_size`. With $d_{\text{ff}}=\frac83d$ the parameter count of @prp-transformer-flops is
$$
N=2Vd+d+L\,(12d^2+2d).
$$

**(a)** All memory in bytes, $4$ per float32.

1. *Parameters:* $4N$.

2. *Gradients:* $4N$.

3. *Optimizer state* (the two moments of AdamW): $8N$.

4. *Activations:* keep the output of every listed operation. The numbers stored per token are:

    | operation | numbers per token |
    |---|---|
    | two RMSNorms | $2d$ |
    | $Q,K,V$ projections | $3d$ |
    | $QK^{\mathsf T}$, then softmax | $hT+hT$ |
    | weighted sum of values, output projection | $d+d$ |
    | $W_1$, SiLU, $W_3$, elementwise product | $4d_{\text{ff}}$ |
    | $W_2$ | $d$ |

    The sum per layer is $8d+4d_{\text{ff}}+2hT=\frac{56}{3}d+2hT$. Outside the layers there are the final RMSNorm ($d$), the logits ($V$), and in the cross-entropy the log-probabilities ($V$) and one loss ($1$). So
$$
\text{activations}=4BT\Big[L\Big(\tfrac{56}{3}d+2hT\Big)+d+2V+1\Big].
$$

5. *Total:* $16N+4BT\big[L(\tfrac{56}{3}d+2hT)+d+2V+1\big]$.

**(b)** For GPT-2 XL, $N=1{,}635{,}537{,}600$ (here $d_{\text{ff}}=\frac83\cdot1600$, not rounded), and one sequence needs $16{,}356{,}618{,}240$ bytes of activations. The peak is
$$
\approx16.36\,B+26.17\ \text{GB}.
$$
From $16.36\,B+26.17\le80$ we get $B\le3.29$, so the largest batch size is $3$.

**(c)** One step of AdamW costs about $16N$ FLOPs, counting each addition, multiplication, division and square root as one, per parameter:

1. first moment $\beta_1m+(1-\beta_1)g$: $3$;

2. second moment $\beta_2v+(1-\beta_2)g^2$: $4$;

3. bias correction of both: $2$;

4. update $\theta-\eta\big(\hat m/(\sqrt{\hat v}+\varepsilon)+\lambda\theta\big)$ of @def-adamw: $7$.

That is linear in $N$, about $2.6\times10^{10}$ for GPT-2 XL, and negligible beside the forward and backward passes. (An implementation that folds the bias correction into the step size saves $2N$.)

**(d)**

1. One forward pass over one sequence of GPT-2 XL costs $3.52\times10^{12}$ FLOPs (@prob-cs336a-1-q18).

2. The backward pass costs twice as much, so one step with $B=1024$ costs $3\cdot1024\cdot3.52\times10^{12}\approx1.08\times10^{16}$ FLOPs.

3. $400{,}000$ steps cost $4.32\times10^{21}$ FLOPs.

4. At $50\%$ of $495$ teraFLOP/s, that is $2.475\times10^{14}$ FLOP/s, this takes $1.75\times10^{7}$ seconds, about $4{,}850$ hours (some $200$ days).

By (b) a batch of $1024$ does not fit on one card, so it would have to be split into small parts whose gradients are added up; the FLOPs stay the same.
:::
