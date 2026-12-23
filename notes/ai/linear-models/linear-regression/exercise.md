::: {.problem #prob-cs229hw-1-q3 origin="external" source="cs229hw-1-q3"}
**Multivariate least squares**

So far in class, we have only considered cases where our target variable $y$ is a scalar value. Suppose that instead of trying to predict a single output, we have a training set with multiple outputs for each example:
$$
\{(x^{(i)},y^{(i)}),\ i=1,\ldots,m\},\quad x^{(i)}\in\mathbb{R}^n,\ y^{(i)}\in\mathbb{R}^p.
$$
Thus for each training example, $y^{(i)}$ is vector-valued, with $p$ entries. We wish to use a linear model to predict the outputs, as in least squares, by specifying the parameter matrix $\Theta$ in
$$
y=\Theta^Tx,
$$
where $\Theta\in\mathbb{R}^{n\times p}$.

(a) The cost function for this case is
$$
J(\Theta)=\frac12\sum_{i=1}^{m}\sum_{j=1}^{p}\left((\Theta^Tx^{(i)})_j-y^{(i)}_j\right)^2.
$$
Write $J(\Theta)$ in matrix-vector notation (i.e., without using any summations). [Hint: Start with the $m\times n$ design matrix
$$
X=\begin{bmatrix}\text{—}\ (x^{(1)})^T\ \text{—}\\ \text{—}\ (x^{(2)})^T\ \text{—}\\ \vdots\\ \text{—}\ (x^{(m)})^T\ \text{—}\end{bmatrix}
$$
and the $m\times p$ target matrix
$$
Y=\begin{bmatrix}\text{—}\ (y^{(1)})^T\ \text{—}\\ \text{—}\ (y^{(2)})^T\ \text{—}\\ \vdots\\ \text{—}\ (y^{(m)})^T\ \text{—}\end{bmatrix}
$$
and then work out how to express $J(\Theta)$ in terms of these matrices.]

(b) Find the closed form solution for $\Theta$ which minimizes $J(\Theta)$. This is the equivalent to the normal equations for the multivariate case.

(c) Suppose instead of considering the multivariate vectors $y^{(i)}$ all at once, we instead compute each variable $y^{(i)}_j$ separately for each $j=1,\ldots,p$. In this case, we have a $p$ individual linear models, of the form
$$
y^{(i)}_j=\theta_j^Tx^{(i)},\quad j=1,\ldots,p.
$$
(So here, each $\theta_j\in\mathbb{R}^n$). How do the parameters from these $p$ independent least squares problems compare to the multivariate solution?
:::
