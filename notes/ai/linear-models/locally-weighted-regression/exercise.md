::: {.problem #prob-cs229hw-1-q2 origin="external" source="cs229hw-1-q2"}
**Locally-weighted logistic regression**

In this problem you will implement a locally-weighted version of logistic regression, where we weight different training examples differently according to the query point. The locally-weighted logistic regression problem is to maximize
$$
\ell(\theta)=-\frac{\lambda}{2}\theta^T\theta+\sum_{i=1}^{m}w^{(i)}\left[y^{(i)}\log h_\theta(x^{(i)})+(1-y^{(i)})\log(1-h_\theta(x^{(i)}))\right].
$$
The $-\frac{\lambda}{2}\theta^T\theta$ here is what is known as a regularization parameter, which will be discussed in a future lecture, but which we include here because it is needed for Newton’s method to perform well on this task. For the entirety of this problem you can use the value $\lambda=0.0001$.

Using this definition, the gradient of $\ell(\theta)$ is given by
$$
\nabla_\theta\ell(\theta)=X^Tz-\lambda\theta
$$
where $z\in\mathbb{R}^m$ is defined by
$$
z_i=w^{(i)}(y^{(i)}-h_\theta(x^{(i)}))
$$
and the Hessian is given by
$$
H=X^TDX-\lambda I
$$
where $D\in\mathbb{R}^{m\times m}$ is a diagonal matrix with
$$
D_{ii}=-w^{(i)}h_\theta(x^{(i)})(1-h_\theta(x^{(i)}))
$$
For the sake of this problem you can just use the above formulas, but you should try to derive these results for yourself as well.

Given a query point $x$, we choose compute the weights
$$
w^{(i)}=\exp\left(-\frac{\|x-x^{(i)}\|^2}{2\tau^2}\right).
$$
Much like the locally weighted linear regression that was discussed in class, this weighting scheme gives more when the “nearby” points when predicting the class of a new example.

(a) Implement the Newton-Raphson algorithm for optimizing $\ell(\theta)$ for a new query point $x$, and use this to predict the class of $x$.

The `q2/` directory contains data and code for this problem. You should implement the `y = lwlr(X_train, y_train, x, tau)` function in the `lwlr.m` file. This function takes as input the training set (the `X_train` and `y_train` matrices, in the form described in the class notes), a new query point `x` and the weight bandwitdh `tau`. Given this input the function should 1) compute weights $w^{(i)}$ for each training example, using the formula above, 2) maximize $\ell(\theta)$ using Newton’s method, and finally 3) output $y=1\{h_\theta(x)>0.5\}$ as the prediction.

We provide two additional functions that might help. The `[X_train, y_train] = load_data;` function will load the matrices from files in the `data/` folder. The function `plot_lwlr(X_train, y_train, tau, resolution)` will plot the resulting classifier (assuming you have properly implemented `lwlr.m`). This function evaluates the locally weighted logistic regression classifier over a large grid of points and plots the resulting prediction as blue (predicting $y=0$) or red (predicting $y=1$). Depending on how fast your `lwlr` function is, creating the plot might take some time, so we recommend debugging your code with `resolution = 50`; and later increase it to at least 200 to get a better idea of the decision boundary.

(b) Evaluate the system with a variety of different bandwidth parameters $\tau$. In particular, try $\tau=0.01, 0.050.1, 0.51.0, 5.0$. How does the classification boundary change when varying this parameter? Can you predict what the decision boundary of ordinary (unweighted) logistic regression would look like?

*Note (these notes):* The `q2/` directory is in [PS1-data.zip](https://see.stanford.edu/materials/aimlcs229/PS1-data.zip) on the course site. The list of values of $\tau$ has lost two commas; it is copied as printed.
:::
