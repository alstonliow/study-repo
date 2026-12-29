::: {.problem #prob-cs229hw-3-q5 origin="external" source="cs229hw-3-q5"}
**The Generalized EM algorithm**

When attempting to run the EM algorithm, it may sometimes be difficult to perform the M step exactly — recall that we often need to implement numerical optimization to perform the maximization, which can be costly. Therefore, instead of finding the global maximum of our lower bound on the log-likelihood, and alternative is to just increase this lower bound a little bit, by taking one step of gradient ascent, for example. This is commonly known as the Generalized EM (GEM) algorithm.

Put slightly more formally, recall that the M-step of the standard EM algorithm performs the maximization
$$
\theta:=\arg\max_\theta\sum_i\sum_{z^{(i)}}Q_i(z^{(i)})\log\frac{p(x^{(i)},z^{(i)};\theta)}{Q_i(z^{(i)})}.
$$
The GEM algorithm, in constrast, performs the following update in the M-step:
$$
\theta:=\theta+\alpha\nabla_\theta\sum_i\sum_{z^{(i)}}Q_i(z^{(i)})\log\frac{p(x^{(i)},z^{(i)};\theta)}{Q_i(z^{(i)})}
$$
where $\alpha$ is a learning rate which we assume is choosen small enough such that we do not decrease the objective function when taking this gradient step.

(a) Prove that the GEM algorithm described above converges. To do this, you should show that the the likelihood is monotonically improving, as it does for the EM algorithm — i.e., show that $\ell(\theta^{(t+1)})\ge\ell(\theta^{(t)})$.

(b) Instead of using the EM algorithm at all, suppose we just want to apply gradient ascent to maximize the log-likelihood directly. In other words, we are trying to maximize the (non-convex) function
$$
\ell(\theta)=\sum_i\log\sum_{z^{(i)}}p(x^{(i)},z^{(i)};\theta)
$$
so we could simply use the update
$$
\theta:=\theta+\alpha\nabla_\theta\sum_i\log\sum_{z^{(i)}}p(x^{(i)},z^{(i)};\theta).
$$
Show that this procedure in fact gives the same update as the GEM algorithm described above.
:::

::: {.problem #prob-cs229hw-4-q1 origin="external" source="cs229hw-4-q1"}
**EM for supervised learning**

In class we applied EM to the unsupervised learning setting. In particular, we represented $p(x)$ by marginalizing over a latent random variable
$$
p(x)=\sum_zp(x,z)=\sum_zp(x|z)p(z).
$$

However, EM can also be applied to the supervised learning setting, and in this problem we discuss a “mixture of linear regressors” model; this is an instance of what is often call the Hierarchical Mixture of Experts model. We want to represent $p(y|x)$, $x\in\mathbb{R}^n$ and $y\in\mathbb{R}$, and we do so by again introducing a discrete latent random variable
$$
p(y|x)=\sum_zp(y,z|x)=\sum_zp(y|x,z)p(z|x).
$$

For simplicity we’ll assume that $z$ is binary valued, that $p(y|x,z)$ is a Gaussian density, and that $p(z|x)$ is given by a logistic regression model. More formally
$$
\begin{aligned}
p(z|x;\phi)&=g(\phi^Tx)^z(1-g(\phi^Tx))^{1-z}\\
p(y|x,z=i;\theta_i)&=\frac{1}{\sqrt{2\pi}\sigma}\exp\left(\frac{-(y-\theta_i^Tx)^2}{2\sigma^2}\right)\quad i=1,2
\end{aligned}
$$
where $\sigma$ is a known parameter and $\phi,\theta_0,\theta_1\in\mathbb{R}^n$ are parameters of the model (here we use the subscript on $\theta$ to denote two different parameter vectors, not to index a particular entry in these vectors).

Intuitively, the process behind model can be thought of as follows. Given a data point $x$, we first determine whether the data point belongs to one of two hidden classes $z=0$ or $z=1$, using a logistic regression model. We then determine $y$ as a linear function of $x$ (different linear functions for different values of $z$) plus Gaussian noise, as in the standard linear regression model. For example, the following data set could be well-represented by the model, but not by standard linear regression.

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.75cm, y=0.75cm]
\draw[->] (0,0) -- (6.2,0) node[lab, right] {$x$};
\draw[->] (0,0) -- (0,5) node[lab, above] {$y$};
\foreach \x/\y in {0.2/4.4,0.6/4.0,0.9/3.8,1.2/3.5,1.5/3.2,1.8/2.8,2.1/2.6,2.4/2.3,2.7/2.0,3.0/1.8,3.3/3.5,3.7/3.8,4.1/3.9,4.5/4.0,4.9/4.2,5.3/4.3,5.8/4.5} \node[lab] at (\x,\y) {$\times$};
\end{tikzpicture}
\end{center}
```

(a) Suppose $x$, $y$, and $z$ are all observed, so that we obtain a training set $\{(x^{(1)},y^{(1)},z^{(1)}),\ldots,(x^{(m)},y^{(m)},z^{(m)})\}$. Write the log-likelihood of the parameters, and derive the maximum likelihood estimates for $\phi$, $\theta_0$, and $\theta_1$. Note that because $p(z|x)$ is a logistic regression model, there will not exist a closed form estimate of $\phi$. In this case, derive the gradient and the Hessian of the likelihood with respect to $\phi$; in practice, these quantities can be used to numerically compute the ML esimtate.

(b) Now suppose $z$ is a latent (unobserved) random variable. Write the log-likelihood of the parameters, and derive an EM algorithm to maximize the log-likelihood. Clearly specify the E-step and M-step (again, the M-step will require a numerical solution, so find the appropriate gradients and Hessians).

Editor's note: the two values of $z$ are $0$ and $1$, so “$i=1,2$” means $i=0,1$.
:::
