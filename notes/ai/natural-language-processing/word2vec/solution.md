<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs224na-2-q1" status="draft"}
**(a)** $\mathbf y$ is one-hot, $y_o=1$ and $y_w=0$ otherwise, so the only term of the sum that survives is $-\log\hat y_o$ (@prp-cross-entropy-one-hot).

**(b)** i.

1. Write the loss out:
$$J=-\log\frac{\exp(\mathbf u_o^\top\mathbf v_c)}{\sum_w\exp(\mathbf u_w^\top\mathbf v_c)}=-\mathbf u_o^\top\mathbf v_c+\log\sum_w\exp(\mathbf u_w^\top\mathbf v_c).$$

2. Differentiate with respect to $\mathbf v_c$:
$$\frac{\partial J}{\partial\mathbf v_c}=-\mathbf u_o+\frac{\sum_w\exp(\mathbf u_w^\top\mathbf v_c)\,\mathbf u_w}{\sum_x\exp(\mathbf u_x^\top\mathbf v_c)}=-\mathbf u_o+\sum_w\hat y_w\mathbf u_w .$$

3. $\sum_w\hat y_w\mathbf u_w=U\hat{\mathbf y}$ and $\mathbf u_o=U\mathbf y$, so
$$\frac{\partial J}{\partial\mathbf v_c}=U(\hat{\mathbf y}-\mathbf y).$$

ii. The gradient is zero exactly when
$$U\hat{\mathbf y}=U\mathbf y=\mathbf u_o,\qquad\text{that is,}\qquad\hat{\mathbf y}-\mathbf y\in N(U).$$
A softmax output has no zero entry, so $\hat{\mathbf y}\ne\mathbf y$; the gradient can vanish only because the columns of $U$ are linearly dependent.

iii. Subtracting the gradient gives $\mathbf v_c+\eta\,\mathbf u_o-\eta\,U\hat{\mathbf y}$. The term $\eta\,\mathbf u_o$ pulls $\mathbf v_c$ towards the vector of the word that was really seen. The term $-\eta\,U\hat{\mathbf y}$ pushes it away from the outside vector the model expects at present, which is the average of all outside vectors weighted by their predicted probabilities.

**(c)** With $\alpha>0$ and $\mathbf u_x=\alpha\mathbf u_y$, both words normalise to the same vector, so the information "how strongly" is lost.

1. It matters when a phrase mixes words that point to opposite sides with different strengths. If a strong positive word has embedding $3\mathbf u$ and a weak negative word $-\mathbf u$, the raw sum $2\mathbf u$ is positive, while the normalised vectors $\hat{\mathbf u}$ and $-\hat{\mathbf u}$ cancel.

2. It does not matter when all the words of the phrase lie on the same side of the decision boundary: scaling each term of the sum by a positive number cannot change the sign of the result. Nor does it matter when all the embeddings already have the same length.

**(d)**
$$\frac{\partial J}{\partial U}=\begin{bmatrix}\dfrac{\partial J}{\partial\mathbf u_1}&\dfrac{\partial J}{\partial\mathbf u_2}&\cdots&\dfrac{\partial J}{\partial\mathbf u_{\lvert\mathrm{Vocab}\rvert}}\end{bmatrix}.$$

**(e)** From step 1 of (b),

1. for $w=o$: $\dfrac{\partial J}{\partial\mathbf u_o}=-\mathbf v_c+\hat y_o\mathbf v_c=(\hat y_o-1)\,\mathbf v_c$;

2. for $w\ne o$: $\dfrac{\partial J}{\partial\mathbf u_w}=\hat y_w\,\mathbf v_c$.

Both are $(\hat y_w-y_w)\,\mathbf v_c$, so in (d) the matrix is $\mathbf v_c(\hat{\mathbf y}-\mathbf y)^\top$ (@thm-skip-gram-gradients).
:::
