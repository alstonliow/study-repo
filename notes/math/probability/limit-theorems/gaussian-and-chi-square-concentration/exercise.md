::: {.problem #prob-cmu36705hw-3-q1 origin="external" source="cmu36705hw-3-q1"}
$\chi^2$ tail bound: In this question, we will prove the $\chi^2$ tail bound from lecture.

- Let $Z\sim N(0,1)$ and $X=Z^2$. Show that when $t<1/2$,
  $$M_{X-1}(t)=\frac{\exp(-t)}{\sqrt{1-2t}}.$$
  What happens to the mgf when $t>1/2$? Is $X$ sub-Gaussian?
- Chernoff: Use the Chernoff method to show that, $P(X-1\ge u)\le\exp(-u^2/8)$ for $u\le1$. You may use that fact that $\frac{\exp(-t)}{\sqrt{1-2t}}\le\exp(2t^2)$ for $|t|\le1/4$. Show that $P(|X-1|\ge u)\le2\exp(-u^2/8)$ for $u\le1$.
- Sums of $\chi^2$ RVs: Define the RV $X_k=\frac1k\sum_{i=1}^kZ_i^2$, where the $Z_i$ are i.i.d. $N(0,1)$. Show that, $P(|X_k-1|\ge u)\le2\exp(-ku^2/8)$ for $u\le1$. Hint: The most straightforward way to do this is to calculate the mgf for $X_k-1$ and repeat the previous steps.
:::
