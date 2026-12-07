---
title: "Semantic Security and Advantage"
sources: [cs255-2, bs-2]
requires: [cs/symmetric-encryption/ciphers-and-perfect-secrecy, cs/time-complexity/complexity-classes]
aliases: [cs/cryptography/semantic-security]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 2 and Boneh–Shoup Section 2.2, in our own wording; proofs written out in steps. -->

Perfect secrecy forces keys as long as messages. Cryptography escapes this by asking only that no *efficient* adversary can tell messages apart, and by measuring how well it can with a number.

::: {#def-distinguishing-advantage .definition name="Advantage"}

For two distributions $P_0,P_1$ on a set $\mathcal Y$ and a test $A:\mathcal Y\to\{0,1\}$, the *advantage* of $A$ in distinguishing them is
$$
\mathrm{Adv}[A;P_0,P_1]=\bigl|\Pr_{y\sim P_0}[A(y)=1]-\Pr_{y\sim P_1}[A(y)=1]\bigr|.
$$
It lies in $[0,1]$: $0$ means $A$ behaves identically on both, $1$ means $A$ separates them perfectly.

:::

::: {#def-negligible .definition name="Negligible function"}

A function $\varepsilon(\lambda)$ of a security parameter $\lambda$ (the key length) is *negligible* if for every constant $c>0$ we have $\varepsilon(\lambda)<\lambda^{-c}$ for all large $\lambda$. A *non-negligible* quantity is one that is not negligible; an event with negligible probability is regarded as never happening in practice.

:::

::: {#def-semantic-security .definition name="Semantic security"}

For a cipher $(E,D)$ and an adversary $A$, run the following experiment $b\in\{0,1\}$:

1. $A$ outputs two messages $m_0,m_1$ of the same length.
2. The challenger draws $k\leftarrow\mathcal K$ and returns $c=E(k,m_b)$.
3. $A$ outputs a bit $b'$.

Let $W_b=\Pr[b'=1]$ in experiment $b$, and $\mathrm{Adv}_{\mathrm{SS}}[A,E]=|W_0-W_1|$. The cipher is *semantically secure* if $\mathrm{Adv}_{\mathrm{SS}}[A,E]$ is negligible for every efficient $A$.

:::

Perfect secrecy says $W_0=W_1$ for *every* $A$; semantic security allows a negligible gap for efficient $A$ only. The relaxation is what makes stream ciphers possible.

::: {#prp-advantage-triangle .proposition name="Hybrid inequality"}

If $P_0,P_1,P_2$ are distributions and $A$ is any test, then
$$
\mathrm{Adv}[A;P_0,P_2]\le\mathrm{Adv}[A;P_0,P_1]+\mathrm{Adv}[A;P_1,P_2].
$$

:::

::: {.proof}

Write $p_i=\Pr_{y\sim P_i}[A(y)=1]$. Then $|p_0-p_2|\le|p_0-p_1|+|p_1-p_2|$ by the triangle inequality, which is the claim.

:::

This is the tool behind every "hybrid argument": to show two distributions are indistinguishable, insert intermediate ones and bound each step. The security proofs for stream ciphers (@thm-stream-cipher-secure) and for CPA modes use it.

::: {#thm-bad-event .theorem name="Union bound for a bad event"}

If two experiments behave identically unless an event $B$ occurs, then for every test $A$, $|\Pr[A=1\text{ in exp. }0]-\Pr[A=1\text{ in exp. }1]|\le\Pr[B]$.

:::

::: {.proof}

1. Let $p_b=\Pr[A=1\wedge\neg B]+\Pr[A=1\wedge B]$ in experiment $b$.
2. The two experiments agree off $B$, so the first terms are equal.
3. Hence $|p_0-p_1|=|\Pr_0[A=1\wedge B]-\Pr_1[A=1\wedge B]|\le\Pr[B]$, because both terms lie in $[0,\Pr[B]]$.

:::
