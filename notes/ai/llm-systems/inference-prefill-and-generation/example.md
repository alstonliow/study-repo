<!-- 2026-12-29: our own numbers, computed by a script; FLOP counts as in the resource-accounting note. -->

::: {#exm-inference-prefill-and-generation-kv-run .example name="Three steps with a KV cache, and what it saves" level="easy"}

*Problem:* One head, $H=2$, no rotation. The tokens are $x_1=(1,0)$, $x_2=(0,1)$, $x_3=(1,1)$, with $q=k=x$ and $v=xW_V$,
$$
W_V=\begin{pmatrix}1&2\\0&1\end{pmatrix}.
$$
Give the attention output at each step. Then count the FLOPs for $L=4$, $d=128$, $d_{\text{ff}}=384$, $V=10{,}000$, $4$ heads.

*Solution:*

1. At step $t$ append $k_t$ and $v_t$, then take the scores $qK^{\mathsf T}/\sqrt2$, their softmax, and the weighted sum of the rows of $V$.

| $t$ | $k$ | $v$ | scores | weights | output |
|--|---|---|------|---------|------|
| 1 | (1,0) | (1,2) | 0.7071 | 1 | (1.000, 2.000) |
| 2 | (0,1) | (0,1) | 0, 0.7071 | 0.3302, 0.6698 | (0.3302, 1.330) |
| 3 | (1,1) | (1,3) | 0.7071, 0.7071, 1.414 | 0.2483, 0.2483, 0.5035 | (0.7517, 2.255) |

2. With the cache, the one new token at position $t$ costs
$$
\begin{aligned}
&8Ld^2+4Ldt+6Ld\,d_{\text{ff}}+2dV\\
&\quad=524{,}288+524{,}288\\
&\qquad+1{,}179{,}648+2{,}560{,}000
\end{aligned}
$$
at $t=256$: $4.79$ megaFLOPs.

3. Without the cache all $256$ tokens go through the layers again (attention counted as $t\times t$, logits for the last token only): $573$ megaFLOPs, $120$ times more.

4. To generate the tokens $1$ to $256$ one after another costs $1.16$ gigaFLOPs with the cache and $68.2$ without, a ratio of $58.9$.

5. The float32 cache holds $2LHKb=2\cdot4\cdot128\cdot4=4096$ bytes per token ($HK=d=128$), $1$ MiB at $256$ tokens.

:::
