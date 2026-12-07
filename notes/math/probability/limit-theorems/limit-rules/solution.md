<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit18650f16-1-q2" status="draft"}
1. True: intersect the two probability-one events of convergence (@prp-limits-of-sums-products).

2. True, by the same proposition (the pair converges in probability, and addition is continuous).

3. False. Let $X\sim N(0,1)$, $X_n=X$ and $Y_n=-X$ for all $n$, and $Y=X$. Then $Y_n\to Y$ in distribution because $-X$ and $X$ have the same law, but $X_n+Y_n=0$ while $X+Y=2X\sim N(0,4)$ (compare the remark after @prp-limits-of-sums-products).

4. False as stated. $p$ is a fixed number, not random: it either lies in $[0.33,0.53]$ or it does not. What is true (approximately, for large $n$) is that the *random* interval $\bar X_n\pm1.96\sqrt{\bar X_n(1-\bar X_n)/n}$, here $0.43\pm0.097\approx[0.33,0.53]$, is produced by a procedure that covers the true $p$ in about $95\%$ of repetitions of the experiment.
:::
