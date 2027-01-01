<!-- 2027-01-01: our own vectors, computed by a script. -->

::: {#exm-data-filtering-classifier-step .example name="One step of a fastText classifier" level="easy"}

*Problem:* The word vectors are $\mathbf a_{\text{the}}=(0,0)$, $\mathbf a_{\text{theorem}}=(2,0)$, $\mathbf a_{\text{free}}=(0,2)$, and $B$ is the identity. Class 1 is "good text", class 2 "junk". Score "the theorem". Then take one gradient step with $\eta=1$ on "free free the theorem", labelled good.

*Solution:*

1. "the theorem": $\mathbf h=(1,0)$ and $P=\operatorname{softmax}(1,0)=(0.7311,0.2689)$.

2. "free free the theorem": every occurrence counts, so $\mathbf h=(2\mathbf a_{\text{free}}+\mathbf a_{\text{the}}+\mathbf a_{\text{theorem}})/4=(0.5,1)$.

3. $P=(0.3775,0.6225)$ and the loss is $-\log0.3775=0.9741$ (natural logarithm).

4. The error is $\mathbf e=P-(1,0)=(-0.6225,0.6225)$.

5. The gradient for $B$ is $\mathbf e\,\mathbf h^{\top}$. The gradient for each word occurrence is $B^{\top}\mathbf e/4=(-0.1556,0.1556)$, with $B$ before the update. "free" occurs twice and moves twice as far.

| quantity | gradient | after the step |
|---|---|---|
| $B$, row 1 | (−0.3112, −0.6225) | (1.3112, 0.6225) |
| $B$, row 2 | (0.3112, 0.6225) | (−0.3112, 0.3775) |
| $\mathbf a_{\text{free}}$ | (−0.3112, 0.3112) | (0.3112, 1.6888) |
| $\mathbf a_{\text{the}}$ | (−0.1556, 0.1556) | (0.1556, −0.1556) |
| $\mathbf a_{\text{theorem}}$ | (−0.1556, 0.1556) | (2.1556, −0.1556) |

6. The new average is $\mathbf h=(0.7334,0.7666)$, $P=(0.7986,0.2014)$ and the loss is $0.2249$.

:::
