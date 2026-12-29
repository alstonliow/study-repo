::: {.problem #prob-cs229hw-2-q5 origin="external" source="cs229hw-2-q5"}
**Uniform convergence**

In class we proved that for any finite set of hypotheses $\mathcal{H}=\{h_1,\ldots,h_k\}$, if we pick the hypothesis $\hat h$ that minimizes the training error on a set of $m$ examples, then with probability at least $(1-\delta)$,
$$
\varepsilon(\hat h)\le\left(\min_i\varepsilon(h_i)\right)+2\sqrt{\frac{1}{2m}\log\frac{2k}{\delta}},
$$
where $\varepsilon(h_i)$ is the generalization error of hypothesis $h_i$. Now consider a special case (often called the *realizable* case) where we know, a priori, that there is some hypothesis in our class $\mathcal{H}$ that achieves zero error on the distribution from which the data is drawn. Then we could obviously just use the above bound with $\min_i\varepsilon(h_i)=0$; however, we can prove a better bound than this.

(a) Consider a learning algorithm which, after looking at $m$ training examples, chooses some hypothesis $\hat h\in\mathcal{H}$ that makes zero mistakes on this training data. (By our assumption, there is at least one such hypothesis, possibly more.) Show that with probability $1-\delta$
$$
\varepsilon(\hat h)\le\frac1m\log\frac{k}{\delta}.
$$
Notice that since we do not have a square root here, this bound is much tighter. [Hint: Consider the probability that a hypothesis with generalization error greater than $\gamma$ makes no mistakes on the training data. Instead of the Hoeffding bound, you might also find the following inequality useful: $(1-\gamma)^m\le e^{-\gamma m}$.]

(b) Rewrite the above bound as a sample complexity bound, i.e., in the form: for fixed $\delta$ and $\gamma$, for $\varepsilon(\hat h)\le\gamma$ to hold with probability at least $(1-\delta)$, it suffices that $m\ge f(k,\gamma,\delta)$ (i.e., $f(\cdot)$ is some function of $k$, $\gamma$, and $\delta$).
:::

::: {.problem #prob-cs229hw-3-q1 origin="external" source="cs229hw-3-q1"}
**Uniform convergence and Model Selection**

In this problem, we will prove a bound on the error of a simple model selection procedure.

Let there be a binary classification problem with labels $y\in\{0,1\}$, and let $\mathcal{H}_1\subseteq\mathcal{H}_2\subseteq\ldots\subseteq\mathcal{H}_k$ be $k$ different finite hypothesis classes ($|\mathcal{H}_i|<\infty$). Given a dataset $S$ of $m$ iid training examples, we will divide it into a training set $S_{\text{train}}$ consisting of the first $(1-\beta)m$ examples, and a hold-out cross validation set $S_{\text{cv}}$ consisting of the remaining $\beta m$ examples. Here, $\beta\in(0,1)$.

Let $\hat h_i=\arg\min_{h\in\mathcal{H}_i}\hat\varepsilon_{S_{\text{train}}}(h)$ be the hypothesis in $\mathcal{H}_i$ with the lowest training error (on $S_{\text{train}}$). Thus, $\hat h_i$ would be the hypothesis returned by training (with empirical risk minimization) using hypothesis class $\mathcal{H}_i$ and dataset $S_{\text{train}}$. Also let $h_i^\star=\arg\min_{h\in\mathcal{H}_i}\varepsilon(h)$ be the hypothesis in $\mathcal{H}_i$ with the lowest generalization error.

Suppose that our algorithm first finds all the $\hat h_i$’s using empirical risk minimization then uses the hold-out cross validation set to select a hypothesis from this the $\{\hat h_1,\ldots,\hat h_k\}$ with minimum training error. That is, the algorithm will output
$$
\hat h=\arg\min_{h\in\{\hat h_1,\ldots,\hat h_k\}}\hat\varepsilon_{S_{\text{cv}}}(h).
$$

For this question you will prove the following bound. Let any $\delta>0$ be fixed. Then with probability at least $1-\delta$, we have that
$$
\varepsilon(\hat h)\le\min_{i=1,\ldots,k}\left(\varepsilon(h_i^*)+\sqrt{\frac{2}{(1-\beta)m}\log\frac{4|\mathcal{H}_i|}{\delta}}\right)+\sqrt{\frac{2}{2\beta m}\log\frac{4k}{\delta}}
$$

(a) Prove that with probability at least $1-\frac\delta2$, for all $\hat h_i$,
$$
|\varepsilon(\hat h_i)-\hat\varepsilon_{S_{\text{cv}}}(\hat h_i)|\le\sqrt{\frac{1}{2\beta m}\log\frac{4k}{\delta}}.
$$

(b) Use part (a) to show that with probability $1-\frac\delta2$,
$$
\varepsilon(\hat h)\le\min_{i=1,\ldots,k}\varepsilon(\hat h_i)+\sqrt{\frac{2}{\beta m}\log\frac{4k}{\delta}}.
$$

(c) Let $j=\arg\min_i\varepsilon(\hat h_i)$. We know from class that for $\mathcal{H}_j$, with probability $1-\frac\delta2$
$$
|\varepsilon(\hat h_j)-\hat\varepsilon_{S_{\text{train}}}(h_j^\star)|\le\sqrt{\frac{2}{(1-\beta)m}\log\frac{4|\mathcal{H}_j|}{\delta}},\quad\forall h_j\in\mathcal{H}_j.
$$
Use this to prove the final bound given at the beginning of this problem.

Editor's note: part (b) gives the last term $\sqrt{\frac{2}{\beta m}\log\frac{4k}{\delta}}$. The $2\beta m$ in the bound at the beginning is a misprint for $\beta m$.
:::
