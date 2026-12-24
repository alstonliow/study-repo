<!-- Added 2026-12-25 (learning path, AI stage 5): a step with numbers of our own, computed by a script. -->

::: {#exm-word2vec-negative-step .example name="One step of negative sampling" level="easy"}

*Problem:* The vocabulary is $1,2,3$ with counts $8,4,4$, and $d=2$. The outside vectors are $\mathbf{u}_1=(1,0)$, $\mathbf{u}_2=(0,1)$, $\mathbf{u}_3=(1,1)$; the pair has centre vector $\mathbf{v}_c=(0.5,-0.5)$ and outside word $o=3$. Make one step of @def-negative-sampling with $K=2$ and $\eta=1$, drawing with the uniform numbers $0.81$, $0.20$, $0.55$.

*Solution:*

1. The weights $\operatorname{count}^{3/4}$ are $4.757,2.828,2.828$ with running sums $4.757,7.585,10.41$. So $P_n=(0.4568,0.2716,0.2716)$, against the frequencies $(0.5,0.25,0.25)$.
2. $0.81\cdot10.41=8.435$ gives word $3=o$: draw again. $0.20$ gives $r=2.083$, word $1$; $0.55$ gives $r=5.728$, word $2$.
3. Scores, gradient factors and terms of the loss:

| word | $\mathbf{u}^\top\mathbf{v}_c$ | $\sigma$ | $g$ | term of $J$ |
|---|---|---|---|---|
| 3 (real) | $0$ | $0.5$ | $-0.5$ | $0.6931$ |
| 1 | $0.5$ | $0.6225$ | $0.6225$ | $0.9741$ |
| 2 | $-0.5$ | $0.3775$ | $0.3775$ | $0.4741$ |

4. So $J=2.141$, and $G=\sum g\,\mathbf{u}=(0.1225,-0.1225)$.
5. Each vector moves by minus $\eta$ times its gradient, all computed from the old values:

| vector | gradient | new value |
|---|---|---|
| $\mathbf{u}_3$ | $(-0.25,0.25)$ | $(1.25,0.75)$ |
| $\mathbf{u}_1$ | $(0.3112,-0.3112)$ | $(0.6888,0.3112)$ |
| $\mathbf{u}_2$ | $(0.1888,-0.1888)$ | $(-0.1888,1.189)$ |
| $\mathbf{v}_c$ | $(0.1225,-0.1225)$ | $(0.3775,-0.3775)$ |

6. With the same three words the loss is now $1.837$. The new score of the real pair is $0.1888$, up from $0$; those of words $1$ and $2$ fell to $0.1425$ and $-0.5201$.

:::
