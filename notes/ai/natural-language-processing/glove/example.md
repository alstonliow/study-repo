<!-- Added 2026-12-25 (learning path, AI stage 5): a step with numbers of our own, computed by a script. -->

::: {#exm-glove-step .example name="One GloVe step" level="easy"}

*Problem:* Continue @exm-glove-1 with $\mathbf{v}_i=(1,0.5)$, $\mathbf{u}_j=(1.5,1)$, $b_i=\tilde b_j=0$ and $X_{ij}=20$. Make one gradient step on this term with $\eta=0.1$.

*Solution:*

1. $f=0.2^{0.75}=0.2991$, and $e=2-\log20=-0.9957$.
2. $g=2fe=-0.5956$. The term is $fe^2=0.2965$.
3. Each parameter moves by $-\eta$ times its gradient:

| parameter | gradient | new value |
|---|---|---|
| $\mathbf{v}_i$ | $g\mathbf{u}_j=(-0.8934,-0.5956)$ | $(1.089,0.5596)$ |
| $\mathbf{u}_j$ | $g\mathbf{v}_i=(-0.5956,-0.2978)$ | $(1.560,1.030)$ |
| $b_i$ | $g=-0.5956$ | $0.05956$ |
| $\tilde b_j$ | $g=-0.5956$ | $0.05956$ |

4. Now $\mathbf{u}_j^\top\mathbf{v}_i+b_i+\tilde b_j=2.394$, so $e=-0.6015$ and the term is $0.1082$.

:::
