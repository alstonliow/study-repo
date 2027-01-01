---
title: "Mixture of Experts"
sources: []
requires: [ai/llm-systems/tensor-and-pipeline-parallelism]
status: draft
---

<!-- 2027-01-01: our own wording, proofs, figure and numbers. -->
<!-- TODO: add sources. Shazeer et al. 2017; Fedus, Zoph and Shazeer 2021 (arXiv 2101.03961, expert capacity and load balancing loss). Neither is in raw/. -->

Can a model have many more parameters without doing more arithmetic for each token?

The idea: keep several feed-forward blocks side by side, called *experts*, and send every token to only a few of them. A small linear layer, the *router*, chooses. With three experts and two choices, each token uses two blocks and skips the third.

## The layer

::: {#def-mixture-of-experts .definition name="Mixture-of-experts layer"}

A *mixture-of-experts* layer replaces the feed-forward block (@def-swiglu) by $E$ blocks $f_1,\dots,f_E$, the experts, and a router matrix $W_g\in\mathbb R^{d\times E}$. For a token $x\in\mathbb R^{1\times d}$ the router gives the probabilities $p=\operatorname{softmax}(xW_g)$.

:::

::: {#def-topk-routing .definition name="Top-k routing"}

Let $T$ be the $k$ experts with the largest $p_e$, ties going to the smaller number. The *gates* and the output are
$$
g_e=\frac{p_e}{\sum_{e'\in T}p_{e'}},\qquad y=\sum_{e\in T}g_e\,f_e(x).
$$

:::

The choice of the set $T$ has no gradient. For $k\ge2$ the router learns through the gates $g_e$, which change smoothly with $W_g$. For $k=1$ the gate is always $1$ and carries no gradient; the Switch Transformer, which takes $k=1$, uses $p_e$ itself as the gate.

::: {#fig-mixture-of-experts-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (x) at (0,0) {$x$};
\node[box] (r) at (1.7,0) {router};
\node[hl box] (a) at (4.2,1.1) {$f_1$};
\node[box] (b) at (4.2,0) {$f_2$};
\node[hl box] (c) at (4.2,-1.1) {$f_3$};
\node[box] (y) at (6.4,0) {$y$};
\draw[map] (x) -- (r);
\draw[map] (r) -- (a);
\draw[map] (r) -- (c);
\draw[map] (a) -- (y);
\draw[map] (c) -- (y);
\end{tikzpicture}
\end{center}
```

One token with $E=3$ and $k=2$: the router picks experts $1$ and $3$, and expert $2$ does no work for this token.

:::

::: {#prp-moe-cost .proposition name="Parameters grow, expert work does not grow with E"}

With SwiGLU experts of inner width $d_{\text{ff}}$, the layer has $3Ed\,d_{\text{ff}}+dE$ parameters and costs $6kd\,d_{\text{ff}}+2dE$ FLOPs per token in its matrix products.

:::

::: {.proof}

1. Each expert has three matrices with $d\,d_{\text{ff}}$ entries each.

2. The router has $dE$ entries, and $xW_g$ costs $2dE$ FLOPs (@prp-matmul-flops).

3. Only $k$ experts run, each with three matrix products of $2d\,d_{\text{ff}}$ FLOPs.

:::

For $d=4096$ and $d_{\text{ff}}=11008$, one dense block has $135{,}266{,}304$ parameters and costs $270{,}532{,}608$ FLOPs per token. With $E=8$ and $k=2$ the mixture has $1{,}082{,}163{,}200$ parameters, eight times as many, and costs $541{,}130{,}752$ FLOPs, twice as much.

## Keeping the load even

Nothing stops the router from sending almost every token to the same expert. Then the others learn nothing, and on several devices one works while the rest wait. An extra term in the loss pushes against this.

::: {#def-load-balancing-loss .definition name="Load balancing loss"}

For a batch of $M$ tokens let $s_e$ be the share of tokens whose first choice is expert $e$, and $P_e=\frac1M\sum_tp_{te}$ the average router probability. The term
$$
L_{\text{bal}}=\alpha\,E\sum_{e=1}^{E}s_eP_e
$$
is added to the training loss; usual settings take $\alpha$ around $0.01$.

:::

If every expert has $s_e=P_e=1/E$, the term equals $\alpha$.

::: {#prp-balance-gradient .proposition name="Gradient of the balance term"}

Hold the shares $s_e$ fixed (they come from a choice and have no gradient) and let $z_t=x_tW_g$. Then
$$
\frac{\partial L_{\text{bal}}}{\partial z_{tj}}=\frac{\alpha E}{M}\,p_{tj}\Bigl(s_j-\sum_ep_{te}s_e\Bigr).
$$

:::

::: {.proof}

1. For a softmax, $\partial p_{te}/\partial z_{tj}=p_{te}(\delta_{ej}-p_{tj})$, where $\delta_{ej}$ is $1$ if $e=j$ and $0$ otherwise.

2. So the derivative is $\frac{\alpha E}{M}\sum_es_e\,p_{te}(\delta_{ej}-p_{tj})$.

3. The term with $\delta_{ej}$ gives $p_{tj}s_j$, and the other gives $-p_{tj}\sum_ep_{te}s_e$.

:::

In words: a gradient step lowers the score of every expert that is more loaded than the token's own average.

## Capacity and devices

The balance term does not guarantee even loads, and fixed array sizes are needed to run fast.

::: {#def-expert-capacity .definition name="Expert capacity"}

Each expert processes at most $C=\lfloor \gamma Mk/E\rfloor$ tokens of a batch, where $\gamma\ge1$ is the *capacity factor*. A token that finds an expert full is *dropped* there: it gets nothing from that expert. The residual connection (@def-residual-connection) still carries the token on.

:::

```{=latex}
\begin{algorithm}
\caption{Mixture-of-experts layer on a batch}
\begin{algorithmic}
\INPUT tokens $x_1,\dots,x_M$, router $W_g$, experts, $k$, $C$
\STATE $y_t\gets0$ for all $t$; all expert lists empty
\FOR{$t=1$ \TO $M$}
    \STATE $p\gets\operatorname{softmax}(x_tW_g)$
    \STATE $T\gets$ the $k$ experts with largest $p_e$
    \FOR{$e\in T$}
        \IF{list $e$ holds fewer than $C$ tokens}
            \STATE append $(t,\ p_e/\sum_{e'\in T}p_{e'})$ to list $e$
        \ENDIF
    \ENDFOR
\ENDFOR
\FOR{$e=1$ \TO $E$}
    \STATE run $f_e$ once on all tokens of list $e$
    \STATE add gate times output to each token's $y_t$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

The gates of a dropped token are not rescaled here. Four tokens and three experts, with the loss, its gradient and one drop, are in @exm-mixture-of-experts-four-tokens.

*Expert parallelism* puts each expert on its own device. Every token's vector travels to its $k$ experts and the results travel back, an exchange of all devices with all (*all-to-all*). If the experts are on other devices, that is about $2kd$ numbers per token. Uneven routing makes devices wait for the fullest one. This is a third way to split a model, beside splitting each matrix (@def-tensor-parallelism) and splitting the layers (@def-pipeline-parallelism).
