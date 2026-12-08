---
title: "Achievability Bounds: Shannon, Dependence Testing and Feinstein"
sources: [mit6441-15]
requires: [math/probability/channel-coding/channel-codes-and-weak-converse]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 15, in our own wording; proofs written out in steps. Logarithms to base 2. -->

The weak converse limits $M^*(\epsilon)$ from above. To show codes exist we choose the codebook at random and decode by a threshold test: decide for the codeword whose log-likelihood ratio against "everything else" is large. That log-ratio is the information density.

::: {#def-information-density .definition name="Information density"}

For a joint law $P_{XY}$ with $P_Y=P_{Y\mid X}\circ P_X$,
$$i(x;y)=\log_2\frac{P_{Y\mid X}(y\mid x)}{P_Y(y)}.$$
It is the log-likelihood ratio of the test "$X=x$ against independence", and $\mathbb E\,i(X;Y)=I(X;Y)$.

:::

::: {#lem-unconditioning .lemma name="Unconditioning trick"}

Let $\bar X$ be independent of $Y$ with $\bar X\sim P_X$, so $(\bar X,Y)\sim P_X\times P_Y$. For every $\gamma$,
$$\Pr[i(\bar X;Y)>\gamma]=\mathbb E\bigl[2^{-i(X;Y)}\mathbf 1\{i(X;Y)>\gamma\}\bigr]\le2^{-\gamma}.$$

:::

::: {.proof}

1. For $x$ fixed, $P_Y(y)=P_{Y\mid X}(y\mid x)\,2^{-i(x;y)}$, so $\Pr[i(x;Y)>\gamma]$ under $P_Y$ equals $\mathbb E[2^{-i(x;Y)}\mathbf 1\{i(x;Y)>\gamma\}\mid X=x]$ under $P_{Y\mid X=x}$.

2. Average over $x\sim P_X$ for the identity. On the event $i>\gamma$ the factor $2^{-i}$ is below $2^{-\gamma}$, and the probability is at most $1$. $\square$

:::

Random coding: draw $c_1,\dots,c_M$ i.i.d. from $P_X$ and decode with a threshold on $i(c_m;y)$.

::: {#thm-shannon-bound .theorem name="Shannon's achievability bound"}

For every $P_X$ and $\tau>0$ there is an $(M,\epsilon)$-code with
$$\epsilon\le\Pr\bigl[i(X;Y)\le\log M+\tau\bigr]+2^{-\tau}.$$

:::

::: {.proof}

1. Set $\gamma=\log M+\tau$. The decoder outputs the smallest $m$ with $i(c_m;y)>\gamma$, and $e$ if none exists.

2. If $W=1$ is sent, an error requires $i(c_1;Y)\le\gamma$ or $i(c_j;Y)>\gamma$ for some $j\ge2$. The codewords $c_j$, $j\ge2$, are independent of $Y$, so by @lem-unconditioning and the union bound the average error over the random codebook is at most $\Pr[i(X;Y)\le\gamma]+(M-1)2^{-\gamma}$.

3. $(M-1)2^{-\gamma}\le2^{-\tau}$. Some codebook is at least as good as the average. $\square$

:::

::: {#thm-dt-bound .theorem name="Dependence-testing (DT) bound"}

For every $P_X$ there is an $(M,\epsilon)$-code with
$$\epsilon\le\mathbb E\Bigl[2^{-\bigl(i(X;Y)-\log\frac{M-1}2\bigr)^+}\Bigr],\qquad x^+=\max(x,0).$$

:::

::: {.proof}

1. Let $\gamma=\log\frac{M-1}2$. Use the decoder of the previous proof: the smallest $m$ with $i(c_m;y)>\gamma$.

2. If message $m$ is sent, an error requires $i(c_m;Y)\le\gamma$ or a *smaller* index $j<m$ passing the threshold. The $m-1$ earlier codewords are independent of $Y$, so the error probability is at most $\Pr[i(X;Y)\le\gamma]+(m-1)\Pr[i(\bar X;Y)>\gamma]$.

3. Average over uniform $m\in[M]$: $\frac1M\sum_m(m-1)=\frac{M-1}2$. Using @lem-unconditioning,
$$\mathbb E P_e\le\mathbb E\Bigl[\mathbf 1\{i\le\gamma\}+\tfrac{M-1}2\,2^{-i}\mathbf 1\{i>\gamma\}\Bigr]=\mathbb E\Bigl[\mathbf 1\{i\le\gamma\}+2^{-(i-\gamma)}\mathbf 1\{i>\gamma\}\Bigr],$$
because $\frac{M-1}2=2^\gamma$.

4. The bracket equals $2^{-(i-\gamma)^+}$. $\square$

:::

The factor $\frac{M-1}2$ instead of $M-1$ in step 3 is what separates the DT bound from Shannon's: the $m$-th message has only $m-1$ competitors that can steal the decision. For the binary erasure channel with uniform input and $z$ erasures among $n$ uses, $i(X;Y)=n-z$ bits, so for $M=2^k$ the bound is approximately $\sum_t\binom nt\delta^t(1-\delta)^{n-t}\,2^{-(n-t-k+1)^+}$ (@prob-mit6441ps-7-q3).

The preceding bounds give an *average* error. A maximal-error code comes from a greedy construction.

::: {#thm-feinstein .theorem name="Feinstein's lemma"}

For every $P_X$, $\gamma>0$ and $\epsilon\in(0,1)$ there is an $(M,\epsilon)_{\max}$-code with
$$M\ \ge\ \gamma\bigl(\epsilon-\Pr[i(X;Y)<\log\gamma]\bigr).$$

:::

::: {.proof}

1. Build the codebook greedily. Suppose $c_1,\dots,c_{j-1}$ are chosen with decoding sets $D_l=\{y:i(c_l;y)\ge\log\gamma\}\setminus\bigcup_{r<l}D_r$ and $\Pr[Y\in D_l\mid X=c_l]\ge1-\epsilon$. Stop when no further $x$ has $\Pr[i(x;Y)\ge\log\gamma,\ Y\notin E\mid X=x]\ge1-\epsilon$, where $E=\bigcup_lD_l$; say $M$ words were chosen.

2. Maximality gives, for every $x$, $\Pr[i(x;Y)\ge\log\gamma,\,Y\notin E\mid X=x]<1-\epsilon$. Averaging over $x\sim P_X$,
$$1-\epsilon>\Pr[i(X;Y)\ge\log\gamma]-\Pr[Y\in E].$$

3. For each $l$, $P_Y(D_l)\le P_Y(\{y:i(c_l;y)\ge\log\gamma\})\le\frac1\gamma$ (@lem-unconditioning with $\ge$), so $P_Y(E)\le\frac M\gamma$.

4. Combine: $1-\epsilon>1-\Pr[i<\log\gamma]-\frac M\gamma$, that is $M>\gamma(\epsilon-\Pr[i<\log\gamma])$. $\square$

:::

Choosing $\log\gamma=\log M+\tau$ turns Feinstein's bound into $\epsilon\le\Pr[i(X;Y)<\log M+\tau]+2^{-\tau}$, the same form as Shannon's, but for the maximal error probability. Feinstein's lemma and its extension to input constraints (@thm-extended-feinstein) are what the capacity theorem of the next note uses.
