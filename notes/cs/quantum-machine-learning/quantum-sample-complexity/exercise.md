::: {.problem #prob-dewolfqc-19-q4 origin="external" source="dewolfqc-19-q4"}
Consider a concept class $\mathcal C$ of functions $f:{\mathcal X}\to\{0,1\}$, with $|{\mathcal X}|=N$ and $VCdim({\mathcal C})=d$.

(a) Consider the following simple (and probably not very time-efficient) learning algorithm:\
    Draw $m$ examples for target function $f$; output an $h\in{\mathcal C}$ consistent with these examples.\
    Let $h\in{\mathcal C}$ be a function with $err_D(f,h)>\varepsilon$.
    Show that at the end of this algorithm, the probability that this particular $h$ is still consistent with the $m$ examples is $<(1-\varepsilon)^m$.

(b) Set $m=\lceil \log(3|{\mathcal C}|)/\log(1/(1-\varepsilon))\rceil$. Show that with probability $\geq 2/3$, the only $h$ that are consistent with the $m$  examples have $err_D(f,h)\leq\varepsilon$.

(c) Derive an upper bound $m=O(d\log(N)/\varepsilon)$ on the classical sample complexity of ($\varepsilon,1/3)$-PAC learning the class $\mathcal C$ using Sauer's lemma, which says that $|{\mathcal C}|\leq \sum_{i=0}^d \binom{N}{i}$.
:::

::: {.problem #prob-dewolfqc-19-q5 origin="external" source="dewolfqc-19-q5"}
Suppose the set $S=\{x_1,\ldots,x_d\}\subseteq{\mathcal X}$ is shattered by concept class $\mathcal C$.
Consider a distribution $D$ that puts $1-4\varepsilon$ probability on $x_1$ and $4\varepsilon/(d-1)$ probability on each of $x_2,\ldots,x_d$.

(a) Let $f\in{\mathcal C}$ be the target function. Show that you need $\Omega((d-1)/\varepsilon)$ examples $\sim D$ to see (with probability $\geq 2/3$) $(x_i,f(x_i))$ for at least 50% of the $i\in \{2,\ldots,d\}$.

(b) Show that the sample complexity of every $(\varepsilon,1/3)$-PAC learner for the class $\mathcal C$ is at least $\Omega((d-1)/\varepsilon)$.
:::
