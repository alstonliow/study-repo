::: {.problem #prob-cmu36705hw-4-q1 origin="external" source="cmu36705hw-4-q1"}
Recall that the Rademacher complexity for a class of functions is $$R_n(\mathcal F)=E_{\epsilon,X}\sup_{f\in\mathcal F}\frac1n\sum_{i=1}^nf(X_i)\epsilon_i.$$ Let $\mathcal F=\{f:f(x)=\langle\beta,x\rangle,\ \|\beta\|_2\le B\}$. Suppose that each $X_i\sim N(0,I_d)$ (multivariate Normal). Now show that: $$R_n(\mathcal F)\le B\sqrt{\frac dn}.$$ Hint: From Jensen's inequality: $E[X]\le\sqrt{E[X^2]}$.
:::
