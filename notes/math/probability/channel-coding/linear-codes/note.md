---
title: "Linear Codes over Additive-Noise Channels"
sources: [mit6441-16]
requires: [math/probability/channel-coding/achievability-bounds]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 16, Section 16.1, in our own wording; the DT-style refinement is stated for the Shannon-type form only. -->

Random codebooks are hard to store and to decode. When the channel only adds noise over a finite field, a *linear* codebook, a subspace, keeps all the error probability bounds and adds structure: decoding depends only on a short syndrome.

::: {#def-linear-code .definition name="Linear code, additive noise"}

Let $\mathbb F_q$ be a finite field. A *linear code* $f\colon\mathbb F_q^k\to\mathbb F_q^n$ is $c_u=uG$ for a generator matrix $G\in\mathbb F_q^{k\times n}$; the codebook $\mathcal C$ is the row space of $G$, equivalently the kernel of a parity-check matrix $H\in\mathbb F_q^{(n-k)\times n}$ with $HG^{\mathsf T}=0$. The channel is *additive-noise* if $Y=X+Z^n$ with $Z^n$ independent of $X$ and law $P_{Z^n}$.

:::

The $[7,4,3]$ Hamming code over $\mathbb F_2$ ($G=[I\ P]$, $H=[P^{\mathsf T}\ I]$ up to signs) is the standard example: seven bits carry four, and any single flipped bit is located by its syndrome.

::: {#thm-syndrome-decoding .theorem name="Syndrome decoding"}

For a linear code over an additive-noise channel there is a maximum likelihood decoder
$$g(y)=y-g_{\rm synd}(Hy^{\mathsf T}),\qquad g_{\rm synd}(s)=\arg\max_{z:\,Hz^{\mathsf T}=s}P_{Z^n}(z),$$
a function of the syndrome $Hy^{\mathsf T}$ only. Its decoding regions are translates $D_u=c_u+D_0$, and $P_{e,\max}=P_e$.

:::

::: {.proof}

1. Maximum likelihood decoding maximises $P_{Y\mid X}(y\mid c)=P_{Z^n}(y-c)$ over $c\in\mathcal C$, that is it picks the most likely noise vector $z=y-c$ with $y-z\in\mathcal C$.

2. $y-z\in\mathcal C$ iff $H(y-z)^{\mathsf T}=0$ iff $Hz^{\mathsf T}=Hy^{\mathsf T}$. So the decoder looks for the most likely $z$ in the coset with syndrome $Hy^{\mathsf T}$.

3. The decision for $y=c_u+z$ is $c_u+(z-g_{\rm synd}(Hz^{\mathsf T}))$, so the error event "$g_{\rm synd}(Hz^{\mathsf T})\neq z$" does not depend on $u$. Hence all messages have the same error probability. $\square$

:::

Linear codes lose nothing against random coding.

::: {#thm-linear-shannon-bound .theorem name="Shannon-type bound for linear codes"}

For every $\tau>0$ and $k$ there is a linear code $\mathbb F_q^k\to\mathbb F_q^n$ for the additive-noise channel with
$$P_{e,\max}=P_e\le\Pr\Bigl[\log_q\frac1{P_{Z^n}(Z^n)}\ge n-k-\tau\Bigr]+q^{-\tau}.$$

:::

::: {.proof}

1. Choose $G$ with i.i.d. uniform entries. For $u\neq0$ the codeword $c_u=uG$ is uniform on $\mathbb F_q^n$, and independent of the noise.

2. By linearity send $u=0$, so $Y=Z^n$. Decode as in @thm-shannon-bound: output the first $u$ with $i(c_u;Y)>\gamma$, where here $i(x;y)=n-\log_q\frac1{P_{Z^n}(y-x)}$ is the information density for uniform input, taking $\gamma=k+\tau$.

3. An error needs $i(0;Z^n)\le\gamma$, which is the event in the bound, or some $u\neq0$ with $i(c_u;Z^n)>\gamma$. Since $c_u$ is uniform and independent of $Z^n$, @lem-unconditioning (base $q$) gives probability at most $q^{-\gamma}$ for each, and $q^k-1$ nonzero messages.

4. So the average error over $G$ is at most $\Pr[\cdot]+q^kq^{-k-\tau}$; some $G$ does at least as well, and $P_{e,\max}=P_e$ by @thm-syndrome-decoding. $\square$

:::

For the binary symmetric channel, $\log_2\frac1{P_{Z^n}(Z^n)}\approx n\,h(\delta)$, so a linear code of rate $\frac kn<1-h(\delta)$ has vanishing error: linear codes achieve the capacity of the BSC. The same holds for the erasure channel (@thm-bec-capacity).
