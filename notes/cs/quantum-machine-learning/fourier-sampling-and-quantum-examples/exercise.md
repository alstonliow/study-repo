::: {.problem #prob-dewolfqc-19-q1 origin="external" source="dewolfqc-19-q1"}
Suppose that for some unknown Boolean function $f:\{0,1\}^n\to\{0,1\}$ and amplitude-vector $(\alpha_x)_{x\in\{0,1\}^n}$, you are given one copy of the $(n+1)$-qubit state 
\[
\sum_{x\in\{0,1\}^n}\alpha_x|x\rangle|f(x)\rangle. 
\]
Show how you can convert this into state
\[
\sum_{x\in\{0,1\}^n}\alpha_x(-1)^{f(x)}|x\rangle|1\rangle
\]
with success probability 1/2, in such a way that you know when you succeeded.
:::

::: {.problem #prob-dewolfqc-19-q2 origin="external" source="dewolfqc-19-q2"}
Consider again the concept class $\mathcal C$ of linear functions mod 2.

(a) Give a classical learning algorithm to learn a linear function exactly with high success probability ($\varepsilon=0,\delta=1/3$) using $O(n)$ uniform random examples and $O(n^3)$ time.

(b) Argue that every classical PAC learner for $\mathcal C$ under uniform $D$, with $\varepsilon<1/4$, needs $\Omega(n)$ examples.
:::

::: {.problem #prob-dewolfqc-19-q3 origin="external" source="dewolfqc-19-q3"}
In the model of *exact learning with membership queries*, the goal is to exactly learn a target function $f\in{\mathcal C}$ from queries to $f$ (so there are no examples in this setting, or rather the learner can choose their own examples).

Show that if $\mathcal C$ is the concept class of linear functions, then a target function $f\in\mathcal C$ can be learned with 1 quantum membership query, but requires $\Omega(n)$ classical membership queries.
:::
