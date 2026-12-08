::: {.problem #prob-cmu36705hw-11-q1 origin="external" source="cmu36705hw-11-q1"}
Suppose we randomize $n$ people to treatment or control. The observed data are $(A_1,Y_1),\dots,(A_n,Y_n)$ where $A_i$ is binary ($A_i=0$ means control and $A_i=1$ means treatment). We have $P(A_i=0)=P(A_i=1)=1/2$. We want to estimate the average treatment effect: $$\tau=E[Y(1)-Y(0)]$$ where $Y(0)$ and $Y(1)$ are the potential outcomes (counterfactuals). Let $$\hat\tau_1=\frac1{n_1}\sum_{i:A_i=1}Y_i-\frac1{n_0}\sum_{i:A_i=0}Y_i.$$ Note that $n_1$ and $n_0$ are random.

(a) Find the limiting distribution of $\sqrt n(\hat\tau-\tau)$.

(b) Construct an asymptotic $1-\alpha$ confidence interval for $\tau$.
:::
