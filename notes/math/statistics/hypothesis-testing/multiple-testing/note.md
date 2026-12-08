---
title: "Multiple Testing: FWER, FDR and the Benjamini–Hochberg Procedure"
sources: [cmu36705-18]
requires: [math/statistics/hypothesis-testing/significance-testing]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 18, in our own wording. The proof of FDR control is the lecture's (after Candès' Stat 300c notes), written out in steps. -->

If $d$ hypotheses are each tested at level $\alpha$, about $\alpha d$ true nulls are rejected by chance. A multiple-testing procedure controls an error rate over the whole family.

::: {#def-fwer-fdr .definition name="FWER and FDR"}

Among $d$ tests, let $V$ be the number of rejected true nulls (false rejections) and $R$ the number of rejections. The *false discovery proportion* is $\mathrm{FDP}=V/R$ (defined to be $0$ if $R=0$), the *false discovery rate* is $\mathrm{FDR}=E[\mathrm{FDP}]$, and the *familywise error rate* is $\mathrm{FWER}=\Pr(V\ge1)$.

:::

Since $\mathrm{FDP}\le\mathbf 1[V\ge1]$ (if $V=0$ then $\mathrm{FDP}=0$, otherwise $V/R\le1$), $\mathrm{FDR}\le\mathrm{FWER}$, so controlling the FWER controls the FDR. When all nulls are true, every rejection is false and $\mathrm{FDP}=\mathbf 1[V\ge1]$, so the two rates coincide. Controlling the FDR is less stringent and gives more power. It is a statement about the average over repeated experiments, not about the proportion of false discoveries in the one experiment at hand.

::: {#def-bh-procedure .definition name="Benjamini–Hochberg procedure"}

Given p-values $p_1,\dots,p_d$, sort them as $p_{(1)}\le\dots\le p_{(d)}$, put $t_i=i\alpha/d$, let $i_{\max}$ be the largest $i$ with $p_{(i)}\le t_i$, and reject the hypotheses with $p_{(1)},\dots,p_{(i_{\max})}$ (reject nothing if no such $i$ exists).

:::

The Bonferroni correction rejects when $p_i\le\alpha/d$, which controls the FWER by the union bound; BH uses the growing thresholds $t_i$, which are as large as $\alpha$ at the top.

::: {#thm-bh-fdr .theorem name="BH controls the FDR under independence"}

If the p-values are independent and each true null has a uniform p-value, $\Pr(p_i\le u)=u$, then BH satisfies $\mathrm{FDR}\le\frac{d_0}d\alpha\le\alpha$, where $d_0$ is the number of true nulls.

:::

::: {.proof}

1. If $d_0=0$ there are no false rejections. Let $I_0$ be the set of true nulls, so $V=\sum_{i\in I_0}\mathbf 1[H_i\text{ rejected}]$ and $\mathrm{FDP}=\sum_{i\in I_0}\frac{\mathbf 1[H_i\text{ rejected}]}{\max(R,1)}$.

2. Fix $i\in I_0$. Let $R^{(i)}$ be the number of rejections BH would make if $p_i$ were replaced by $0$; it is a function of the other p-values only, hence independent of $p_i$.

3. Claim: for each $k\ge1$, $\{H_i\text{ rejected},R=k\}=\{p_i\le k\alpha/d,\ R^{(i)}=k\}$.
   - ($\subseteq$) If $H_i$ is rejected and $R=k$, then $p_i\le p_{(k)}\le k\alpha/d$. Lowering $p_i$ keeps it among the $k$ smallest, so the order statistics of rank above $k$ are unchanged and still violate their conditions, while rank $k$ still satisfies it; so $R^{(i)}=k$.
   - ($\supseteq$) If $R^{(i)}=k$ and $p_i\le k\alpha/d$, the $k$ smallest p-values with $p_i$ lowered to $0$ are all $\le k\alpha/d$; restoring $p_i\le k\alpha/d$ keeps them so, hence $p_{(k)}\le k\alpha/d$. For rank $j>k$, raising $p_i$ can only raise order statistics, so $p_{(j)}>j\alpha/d$ still. Hence $R=k$ and $p_i\le p_{(k)}$ is not needed to conclude that $i$ is among the rejected, since any p-value $\le k\alpha/d$ that exceeded $p_{(k)}$ would be $p_{(j)}$ with $j>k$ and $p_{(j)}\le k\alpha/d<j\alpha/d$, contradicting the above.

4. Therefore, using independence and uniformity,
   $$E\Bigl[\frac{\mathbf 1[H_i\text{ rejected}]}{\max(R,1)}\Bigr]=\sum_{k=1}^d\frac1k\Pr\bigl(p_i\le\tfrac{k\alpha}d\bigr)\Pr\bigl(R^{(i)}=k\bigr)=\sum_{k=1}^d\frac\alpha d\Pr\bigl(R^{(i)}=k\bigr)\le\frac\alpha d.$$

5. Summing over the $d_0$ true nulls gives $\mathrm{FDR}\le d_0\alpha/d$.

:::

The heuristic behind the result: at the cutoff $i_{\max}$ one expects $d_0i_{\max}\alpha/d$ true nulls below the threshold, a fraction $d_0\alpha/d$ of the $i_{\max}$ rejections. The proof is needed because $i_{\max}$ is random and the numerator and denominator of the FDP are dependent. A modified procedure controls the FDR under arbitrary dependence, with $\alpha$ replaced by $\alpha/\sum_{j\le d}1/j$.
