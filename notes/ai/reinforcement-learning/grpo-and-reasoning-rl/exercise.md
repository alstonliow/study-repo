::: {.problem #prob-cs336a-5-q2 origin="external" source="cs336a-5-q2"}
Let $\pi_\theta$ define a policy over the binary action space $\mathcal A=\{0,1\}$ with $\pi_\theta(A=1)=p=\sigma(\theta)$, where $\sigma$ represents the sigmoid function $\sigma(\theta)=\frac1{1+e^{-\theta}}$. Our binary reward function will assign reward $1$ to action $A=1$ and reward $0$ otherwise, or $r(A)=\mathbb 1\{A=1\}$.

(a) Let the policy gradient estimator be given by
$$\frac1n\sum_{i=1}^{n}r(A_i)\nabla_\theta\log\pi_\theta(A_i)$$
given $n$ samples $A_i\overset{\text{iid}}{\sim}\pi_\theta$. What is the variance of this estimator?

*Deliverable:* An expression in terms of $n$ and $p$, accompanied by a derivation.

(b) Let the baseline-adjusted policy gradient estimator be given by
$$\frac1n\sum_{i=1}^{n}\bigl(r(A_i)-b\bigr)\nabla_\theta\log\pi_\theta(A_i)$$
given $n$ samples $A_i\overset{\text{iid}}{\sim}\pi_\theta$. What is the variance of this estimator?

*Deliverable:* An expression in terms of $n$, $b$, and $p$, accompanied by a derivation and some discussion.

(c) What is the resulting variance if we substitute the "population mean" baseline $b=p$? Compare this variance to that of the unadjusted policy gradient estimator: is it always lower, always higher, or sometimes higher or lower depending on $p$?
:::

::: {.problem #prob-cs336a-5-q13 origin="external" source="cs336a-5-q13"}
Before running any experiments, think about the difference between normalizing each sequence by sequence length, versus normalizing all sequences by the same constant. What are the pros and cons of each approach? Are there specific settings or examples where one approach seems better?

*Deliverable:* A few sentences of discussion.
:::
