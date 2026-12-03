::: {.problem #prob-cs364ap-2-q8 origin="external" source="cs364ap-2-q8"}
Recall the Prophet Inequality from Lecture 6.

(a) Extend the Prophet Inequality to the case where there is no threshold $t$ with $q(t)=\frac12$, where $q(t)$ is the probability that no prize meets the threshold.

[Hint: define $t$ such that $\Pr[\pi_i>t\text{ for all }i]\le\frac12\le\Pr[\pi_i\ge t\text{ for all }i]$, and show that one of the two corresponding strategies ("first prize $\ge t$" or "first prize $>t$") satisfies the Prophet Inequality.]

(b) Show that the $\frac12$-approximation in the Prophet Inequality cannot be improved: for every constant $c>\frac12$, there are distributions $G_1,\ldots,G_n$ such that every strategy, threshold or otherwise, has expected value less than $c\cdot\mathbb E_{\pi\sim G}[\max_i\pi_i]$.

(c) (Extra credit) Can the Prophet Inequality be improved for i.i.d. distributions, where $G_1=G_2=\cdots=G_n$?
:::
