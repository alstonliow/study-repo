<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs188hw-9-q2" status="draft"}
The model is $a\to s_p$, $a\to s_g$ (@def-naive-bayes); estimates are counts over the six examples (three per action).

1. $P(s_p=C\mid\text{left})=\frac13$ (the left examples have $s_p=B,C,A$), $P(s_p=A\mid\text{right})=\frac03=0$ (the right examples have $s_p=C,B,C$), and $P(\text{left})=\frac36=\frac12$.
2. **Left, then Right.** For $s_p=A$, $s_g=C$: left scores $\frac12\cdot\frac13\cdot\frac13=\frac1{18}$ ($s_g=C$ once among left), right scores $\frac12\cdot0\cdot\frac13=0$. For $s_p=C$, $s_g=B$: left scores $\frac12\cdot\frac13\cdot\frac13=\frac1{18}$, right scores $\frac12\cdot\frac23\cdot\frac13=\frac19$.
3. **The second, fourth and fifth.** The smoothing strength is a hyperparameter, tuned on validation data (@sec-ai-machine-learning-generalization): tuned on training data it would always prefer $k=0$, which fits the training data best, and tuned on the test set it would make the test accuracy an overestimate. With $k=0$, zero counts (like $P(s_p=A\mid\text{right})=0$ above) rule actions out on the strength of six examples: overfitting. As $k\to\infty$ every smoothed conditional tends to the uniform distribution, the same for both actions, so the posterior tends to the prior, here $\frac12$ for each action.
:::

::: {.solution for="prob-cs229hw-1-q4" status="draft"}
**(a)** Since $p(x,y)=p(y)\prod_jp(x_j\mid y)$ and the examples are independent,
$$\begin{aligned}
\ell(\varphi)=\sum_{i=1}^{m}\Big[&\,y^{(i)}\log\phi_y+(1-y^{(i)})\log(1-\phi_y)\\
&+\sum_{j=1}^{n}\Big(x^{(i)}_j\log\phi_{j|y^{(i)}}+(1-x^{(i)}_j)\log(1-\phi_{j|y^{(i)}})\Big)\Big].
\end{aligned}$$

**(b)** Each parameter occurs in its own terms, so they are maximised one at a time. All the terms have the form $g(\phi)=a\log\phi+b\log(1-\phi)$ with counts $a,b\ge0$. It is concave, and $g'(\phi)=a/\phi-b/(1-\phi)=0$ gives $\phi=a/(a+b)$. (If $a=0$ or $b=0$ the maximum is at the end of $[0,1]$, which the same formula gives.)

1. For $\phi_y$: $a$ is the number of examples with $y^{(i)}=1$ and $b$ the number with $y^{(i)}=0$, so
$$\phi_y=\frac{\sum_i1\{y^{(i)}=1\}}{m}.$$

2. For $\phi_{j|y=0}$: only examples with $y^{(i)}=0$ contain it; $a$ counts those with $x^{(i)}_j=1$ and $b$ those with $x^{(i)}_j=0$, so
$$\phi_{j|y=0}=\frac{\sum_i1\{x^{(i)}_j=1\wedge y^{(i)}=0\}}{\sum_i1\{y^{(i)}=0\}}.$$

3. The same with $y=1$ gives $\phi_{j|y=1}$. This is the rule "count and normalise" of @thm-count-normalize-mle.

**(c)** Assume all parameters lie strictly between $0$ and $1$ (smoothing guarantees this).

1. Both posteriors have the same denominator $p(x)>0$, so $p(y=1\mid x)\ge p(y=0\mid x)$ holds exactly when
$$\log\frac{p(x\mid y=1)\,p(y=1)}{p(x\mid y=0)\,p(y=0)}\ge0 .$$

2. Put in the model:
$$\log\frac{\phi_y}{1-\phi_y}+\sum_{j=1}^{n}\Big[x_j\log\frac{\phi_{j|y=1}}{\phi_{j|y=0}}+(1-x_j)\log\frac{1-\phi_{j|y=1}}{1-\phi_{j|y=0}}\Big]\ge0 .$$

3. Collect the constant and the factor of each $x_j$. The left side is $\theta^T\begin{bmatrix}1\\x\end{bmatrix}$ with
$$\theta_0=\log\frac{\phi_y}{1-\phi_y}+\sum_{j=1}^{n}\log\frac{1-\phi_{j|y=1}}{1-\phi_{j|y=0}},$$
$$\theta_j=\log\frac{\phi_{j|y=1}\,(1-\phi_{j|y=0})}{\phi_{j|y=0}\,(1-\phi_{j|y=1})}\qquad(j=1,\dots,n).$$

So naive Bayes with binary features is a linear classifier.
:::
