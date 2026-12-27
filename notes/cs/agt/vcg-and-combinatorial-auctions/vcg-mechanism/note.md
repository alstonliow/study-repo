---
title: "The VCG Mechanism"
sources: [cs364a-7]
requires: [cs/agt/myerson-lemma/revelation-principle]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 7, in our own wording; proofs written out in steps. -->

::: {#def-general-mechanism-design .definition name="General mechanism design problem"}

There are $n$ agents and a finite set $\Omega$ of *outcomes*. Agent $i$ has a private valuation $v_i(\omega)\ge0$ for each outcome $\omega\in\Omega$ (so it has up to $|\Omega|$ private parameters: this is *multi-parameter*). The agents bid $b_i(\omega)\ge0$ for every outcome. A direct-revelation mechanism chooses an outcome $\omega^*=x(\mathbf b)$ and payments $p_i(\mathbf b)$, and agent $i$ has quasi-linear utility $v_i(\omega^*)-p_i$. The *welfare* of $\omega$ is $\sum_iv_i(\omega)$.

:::

A single-item auction is the special case in which $\Omega$ has $n+1$ outcomes (who wins) and $v_i(\omega)=0$ unless $i$ wins. Myerson's lemma does not apply, since it is not clear what monotonicity means for several parameters, but there is a direct construction.

::: {#def-vcg .definition name="Vickrey–Clarke–Groves (VCG) mechanism"}

Given bids $\mathbf b$,
$$
\omega^*=x(\mathbf b)=\arg\max_{\omega\in\Omega}\sum_{j=1}^nb_j(\omega),\qquad
p_i(\mathbf b)=\max_{\omega\in\Omega}\sum_{j\ne i}b_j(\omega)-\sum_{j\ne i}b_j(\omega^*).
$$
The payment of $i$ is its *externality*: the welfare the other agents lose because $i$ takes part.

:::

::: {#thm-vcg-dsic .theorem name="VCG is DSIC and surplus-maximizing"}

For every general mechanism design problem the VCG mechanism is DSIC and maximizes welfare when everyone bids truthfully.

:::

::: {.proof}

Fix agent $i$ and the bids $\mathbf b_{-i}$ of the others; agent $i$ has true valuation $v_i$.

1. If the chosen outcome is $\omega^*$, the utility of $i$ is
$$
\underbrace{v_i(\omega^*)+\sum_{j\ne i}b_j(\omega^*)}_{(A)}\ -\ \underbrace{\max_{\omega}\sum_{j\ne i}b_j(\omega)}_{(B)} .
$$

2. Term $(B)$ does not depend on $b_i$. So $i$ wants an outcome that maximizes $(A)$.

3. The mechanism chooses an outcome that maximizes $b_i(\omega)+\sum_{j\ne i}b_j(\omega)$. If $b_i=v_i$ this is exactly $(A)$. So truthful bidding makes the mechanism maximize the agent's own utility; no other bid does better.

4. Welfare maximization for truthful bids holds by the definition of $x$.

:::

::: {#prp-vcg-payments-bounds .proposition name="Payments are between $0$ and the bid"}

$0\le p_i(\mathbf b)\le b_i(\omega^*)$, so a truthful agent has nonnegative utility.

:::

::: {.proof}

1. Nonnegativity: the outcome $\omega^*$ is feasible for the maximum in the first term, so $\max_\omega\sum_{j\ne i}b_j(\omega)\ge\sum_{j\ne i}b_j(\omega^*)$.

2. Upper bound: $\omega^*$ maximizes $\sum_jb_j(\omega)$, so $\sum_{j}b_j(\omega^*)\ge\sum_jb_j(\omega')$ for the outcome $\omega'$ attaining the first maximum. Subtract $\sum_{j\ne i}$ and rearrange: $b_i(\omega^*)\ge b_i(\omega')+\sum_{j\ne i}b_j(\omega')-\sum_{j\ne i}b_j(\omega^*)=b_i(\omega')+p_i\ge p_i$, since bids are nonnegative. (With negative valuations the bound can fail.)

:::

Equivalently, $p_i=b_i(\omega^*)-\bigl[\sum_jb_j(\omega^*)-\max_\omega\sum_{j\ne i}b_j(\omega)\bigr]$: the bid minus a *rebate* equal to the welfare gain due to $i$. For a single item the winner pays its bid minus the rebate $b_1-b_2$, that is, the second-highest bid: Vickrey.

::: {#rmk-vcg-limits}

VCG solves the incentive problem in principle but is often impractical: the welfare maximization may be NP-hard, and each bidder must report a value for every outcome. These issues and a revenue weakness are taken up in @sec-cs-agt-vcg-and-combinatorial-auctions-combinatorial-auctions. Problem Set 2 (Problem 12(a)) extends VCG to *affine maximizers* $c(\omega)+\sum_iw_iv_i(\omega)$ with public $c$ and weights $w_i\ge 0$.

:::

::: {#fig-vcg-mechanism-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (a) at (0,0) {bids $b_i(\omega)$};
\node[box] (b) at (3.4,0) {$\omega^*$: max welfare};
\node[box] (c) at (7,0) {pay externality};
\draw[->] (a)--(b); \draw[->] (b)--(c);
\end{tikzpicture}
\end{center}
```

The two steps of VCG.

:::
