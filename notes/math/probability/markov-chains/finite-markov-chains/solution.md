<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-2-q3" status="draft"}
(a) Markov: $S_{t+1}=S_t\pm1$ with an independent fair sign.

(b) Markov. From $0$ the process moves to $1$. If $|S_t|=k>0$ then $S_t=k$ or $-k$, and in either case $|S_{t+1}|$ is $k+1$ or $k-1$ with probability $\frac12$ each, whatever the past. So the conditional law of $X_{t+1}$ given the whole past depends only on $X_t$.

(c) Markov: a random walk with i.i.d. increments $Y_t-1/\lambda$ independent of the past.

(d) Not Markov. Let $P_t=Z_t\cdots Z_0$, so $X_{t+1}-X_t=P_t$ and $P_t=Z_tP_{t-1}=Z_t(X_t-X_{t-1})$. Hence, given the past, $X_{t+1}=X_t+Z_t(X_t-X_{t-1})$ with $Z_t$ independent of it, and the conditional law depends on $X_{t-1}$, which (the $Z$'s being continuous) is not determined by $X_t$. The pair $(X_t,P_{t-1})$ is Markov.

(e) Not Markov, for the same reason: with $D_t=W_0+\dots+W_t$, $X_{t+1}=X_t+D_t=X_t+(X_t-X_{t-1})+W_t$, so given the past, $X_{t+1}\sim N(2X_t-X_{t-1},\sigma^2)$, which depends on $X_{t-1}$. The pair $(X_t,X_{t-1})$ is Markov.
:::
