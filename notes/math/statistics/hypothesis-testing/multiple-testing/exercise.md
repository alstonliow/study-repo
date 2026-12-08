::: {.problem #prob-cmu36705hw-9-q1 origin="external" source="cmu36705hw-9-q1"}
Suppose that we have $d$ hypotheses, which are ordered a-priori (i.e. without looking at the data). We use the following procedure:

(a) If $p_1\ge\alpha$, we accept all the null hypotheses and stop, else we reject $H_{01}$ and continue to the next step.

(b) If $p_2\ge\alpha$, we accept $H_{02},\dots,H_{0d}$ and stop, otherwise we reject $H_{02}$ and continue.

(c) $\dots$

Suppose that the p-values are independent: does this procedure control the FWER at $\alpha$? Would this still be the case if the p-values were dependent? Is this procedure more/less/incomparable in power to the Bonferroni procedure? Explain your answer.
:::

::: {.problem #prob-cmu36705hw-9-q2 origin="external" source="cmu36705hw-9-q2"}
Suppose that a scientist plans to do 1000 gene association tests. Before looking at the data she orders the hypotheses according to her belief, placing "promising" genes first and then less promising ones and so on. She then does the following:

(a) She computes p-values for every hypothesis.

(b) She rejects the first null hypothesis if the p-value $\le\alpha/2$, the second null if the p-value is $\le\alpha/4$ and so on.

Does her procedure control the FWER at a reasonable level? If not, explain why not and if yes, give a proof.
:::
