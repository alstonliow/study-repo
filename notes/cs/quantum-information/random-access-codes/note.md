---
title: "Quantum Random Access Codes"
sources: [dewolfqc-15]
requires: [cs/quantum-information/holevo-and-low-dimensional-encodings, math/probability/information-measures/entropy]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 15 (Random access codes), in our own wording. Nayak's theorem is cited with its intuition, not proved. -->

Recovering a whole $n$-bit string from a quantum state needs about $n$ qubits by @thm-holevo; one might hope that recovering only *one bit of our choice* needs far fewer. Nayak's theorem says this hope fails asymptotically.

::: {#def-quantum-rac .definition name="Quantum random access code"}

An encoding $x\mapsto\rho_x$ of $x\in\{0,1\}^n$ into $m$-qubit states is a *quantum random access code* with success probability $p$ if for every $i\in[n]$ there is a two-outcome measurement $\{M_i,I-M_i\}$ (outcome $1$ for $M_i$) such that, for $x$ uniformly random, the bit $x_i$ is recovered with probability at least $p$ averaged over $x$ and the measurement randomness. A stronger worst-case version asks $\mathrm{Tr}(M_i\rho_x)\ge p$ if $x_i=1$ and $\le1-p$ if $x_i=0$ for all $x$.

:::

Measuring $\rho_x$ to learn $x_i$ may disturb it, and by the no-cloning theorem (@thm-no-cloning) we cannot make copies first, so in general only one bit can be read out reliably. Quantum codes can be shorter in tiny cases: two bits fit into one qubit so that each is recovered with probability about $0.85$, while a classical bit gives at most $3/4$ for two bits (see the exercises of this note).

::: {#thm-nayak .theorem name="Nayak's bound for random access codes"}

If $x\mapsto\rho_x$ is a quantum random access code encoding $n$ bits into $m$ qubits with success probability $p$ for each bit, then

$$
m\ \ge\ \big(1-H(p)\big)\,n,\qquad H(p)=-p\log p-(1-p)\log(1-p).
$$

:::

We do not prove this. The idea: a state that predicts $X_i$ with probability $p_i$ reduces the uncertainty about $X_i$ from $1$ bit to $H(p_i)$ bits, so it carries at least $1-H(p_i)$ bits of information about $X_i$. The $X_i$ are independent, so by subadditivity of mutual information the state carries at least $\sum_i(1-H(p_i))$ bits of information about $X$, which Holevo's theorem bounds by $m$. The bound is tight up to an additive $O(\log n)$, even with classical randomised encodings.

For the applications we need how fast $1-H(p)$ grows away from $p=1/2$.

::: {#lem-binary-entropy-gap .lemma name="Entropy deficit near $1/2$"}

For $\eta\in[0,\frac12]$,

$$
\frac{2}{\ln 2}\,\eta^2\ \le\ 1-H\big(\tfrac12+\eta\big)\ \le\ 4\eta^2 ,
$$

so $1-H(\frac12+\eta)=\Theta(\eta^2)$.

:::

::: {.proof}

1. Write $p=\frac12+\eta$. Then $1-H(p)=D(p\,\|\,\frac12)$, the relative entropy (@def-relative-entropy) of a coin with bias $p$ from a fair coin, because $D(p\|\frac12)=p\log(2p)+(1-p)\log(2(1-p))=1-H(p)$.

2. Pinsker's inequality $D(P\|Q)\ge\frac{1}{2\ln2}\lVert P-Q\rVert_1^2$ (in bits) with $\lVert P-Q\rVert_1=2\eta$ gives the lower bound $\frac{4\eta^2}{2\ln2}=\frac2{\ln2}\eta^2$.

3. For the upper bound use $H(p)\ge4p(1-p)$ for $p\in[0,1]$. Since $p(1-p)=\frac14-\eta^2$, this gives $1-H(p)\le1-(1-4\eta^2)=4\eta^2$.

:::

Together, @thm-nayak and @lem-binary-entropy-gap say: a random access code with advantage $\eta=p-\frac12$ needs $m\ge\frac{2}{\ln2}\eta^2n$ qubits, a linear number for any constant advantage.

::: {#exm-nayak-numbers .example name="Numbers"}

For $p=0.85$ we get $H(0.85)\approx0.610$, so $m\ge0.39\,n$. Conversely, with $m=1$ qubit the lemma forces $1\ge\frac2{\ln2}\eta^2n$, that is $\eta\le\sqrt{\ln2/2}/\sqrt n\approx0.59/\sqrt n$: one qubit holding $n$ bits can give each bit a success probability of at most $\frac12+O(1/\sqrt n)$.

:::
