<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs224na-2-q6" status="draft"}
| Stack | Buffer | New dependency | Transition |
|---|---|---|---|
| [ROOT] | [I, presented, my, findings, at, the, NLP, conference] | | Initial Configuration |
| [ROOT, I] | [presented, my, findings, at, the, NLP, conference] | | SHIFT |
| [ROOT, I, presented] | [my, findings, at, the, NLP, conference] | | SHIFT |
| [ROOT, presented] | [my, findings, at, the, NLP, conference] | presented$\to$I | LEFT-ARC |
| [ROOT, presented, my] | [findings, at, the, NLP, conference] | | SHIFT |
| [ROOT, presented, my, findings] | [at, the, NLP, conference] | | SHIFT |
| [ROOT, presented, findings] | [at, the, NLP, conference] | findings$\to$my | LEFT-ARC |
| [ROOT, presented] | [at, the, NLP, conference] | presented$\to$findings | RIGHT-ARC |
| [ROOT, presented, at] | [the, NLP, conference] | | SHIFT |
| [ROOT, presented, at, the] | [NLP, conference] | | SHIFT |
| [ROOT, presented, at, the, NLP] | [conference] | | SHIFT |
| [ROOT, presented, at, the, NLP, conference] | [] | | SHIFT |
| [ROOT, presented, at, the, conference] | [] | conference$\to$NLP | LEFT-ARC |
| [ROOT, presented, at, conference] | [] | conference$\to$the | LEFT-ARC |
| [ROOT, presented, conference] | [] | conference$\to$at | LEFT-ARC |
| [ROOT, presented] | [] | presented$\to$conference | RIGHT-ARC |
| [ROOT] | [] | ROOT$\to$presented | RIGHT-ARC |

A RIGHT-ARC has to wait until the word it removes has all its dependents: *findings* has only *my*, so it is attached at once, while *presented* stays on the stack until *conference* has been attached to it (@def-static-oracle).
:::

::: {.solution for="prob-cs224na-2-q7" status="draft"}
In $2n$ steps: each of the $n$ words is moved from the buffer to the stack by exactly one SHIFT, and is later removed from the stack by exactly one LEFT-ARC or RIGHT-ARC (@thm-parse-steps). For the sentence of the previous exercise, $n=8$ gives $16$ transitions.
:::

::: {.solution for="prob-cs224na-2-q8" status="draft"}
i. Here $\mathbf x$ is a row vector and $W$ has one column per hidden unit.

1. The $i$th hidden unit is
$$h_i=\mathrm{ReLU}\Big(\sum_kx_kW_{ki}+b_{1,i}\Big)=\mathrm{ReLU}(z_i).$$

2. The derivative of the ReLU is $1$ for a positive argument and $0$ for a negative one, and $\partial z_i/\partial x_j=W_{ji}$. So
$$\frac{\partial h_i}{\partial x_j}=\mathbf 1\{z_i>0\}\,W_{ji}.$$

ii.

1. Since $y_j=1$ only for $j=c$, and $\hat y_c=e^{l_c}/\sum_je^{l_j}$,
$$J=-\log\hat y_c=-l_c+\log\sum_{j=1}^{3}e^{l_j}.$$

2. Differentiating with respect to $l_i$,
$$\frac{\partial J}{\partial l_i}=-\mathbf 1\{i=c\}+\frac{e^{l_i}}{\sum_je^{l_j}}=\hat y_i-y_i .$$

3. So the derivative is $\hat y_c-1$ for the true class and $\hat y_i$ for the other two.
:::
