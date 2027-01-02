<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-3-q5" status="draft"}
Write
$$J(Q,\theta)=\sum_i\sum_{z^{(i)}}Q_i(z^{(i)})\log\frac{p(x^{(i)},z^{(i)};\theta)}{Q_i(z^{(i)})}.$$

**(a)**

1. By @thm-elbo, $\ell(\theta)\ge J(Q,\theta)$ for every $Q$, with equality when $Q_i(z^{(i)})=p(z^{(i)}\mid x^{(i)};\theta)$.

2. In iteration $t$ the E-step takes $Q^{(t)}$ equal to the posterior at $\theta^{(t)}$, so $J(Q^{(t)},\theta^{(t)})=\ell(\theta^{(t)})$.

3. The M-step takes a gradient step on $J(Q^{(t)},\cdot)$ with $\alpha$ small enough that $J$ does not decrease.

4. Therefore
$$\ell(\theta^{(t+1)})\ge J(Q^{(t)},\theta^{(t+1)})\ge J(Q^{(t)},\theta^{(t)})=\ell(\theta^{(t)}).$$

5. A non-decreasing sequence that is bounded above converges. So the likelihoods converge whenever $\ell$ is bounded above (as it is for discrete data, where $\ell\le0$). This says nothing about reaching a global maximum.

**(b)**

1. The gradient of the log-likelihood is
$$\nabla_\theta\ell(\theta)=\sum_i\frac{\sum_{z^{(i)}}\nabla_\theta p(x^{(i)},z^{(i)};\theta)}{\sum_{z}p(x^{(i)},z;\theta)}.$$

2. Use $\nabla p=p\,\nabla\log p$ in the numerator, and note that $p(x^{(i)},z^{(i)};\theta)/p(x^{(i)};\theta)=p(z^{(i)}\mid x^{(i)};\theta)$:
$$\nabla_\theta\ell(\theta)=\sum_i\sum_{z^{(i)}}p(z^{(i)}\mid x^{(i)};\theta)\,\nabla_\theta\log p(x^{(i)},z^{(i)};\theta).$$

3. In GEM the $Q_i$ are constants in the M-step, so
$$\nabla_\theta J(Q,\theta)=\sum_i\sum_{z^{(i)}}Q_i(z^{(i)})\,\nabla_\theta\log p(x^{(i)},z^{(i)};\theta).$$

4. The E-step has just set $Q_i$ to the posterior at the current $\theta$, so the two gradients are equal at that $\theta$, and the two updates are the same.
:::

::: {.solution for="prob-cs229hw-4-q1" status="draft"}
Write $g_i=g(\phi^Tx^{(i)})$. Let $X$ have rows $x^{(i)T}$ and let $\vec y$ collect the targets.

**(a)**

1. The conditional log-likelihood of the data is
$$\ell=\sum_{i=1}^{m}\Big[z^{(i)}\log g_i+(1-z^{(i)})\log(1-g_i)-\log(\sqrt{2\pi}\,\sigma)-\frac{(y^{(i)}-\theta_{z^{(i)}}^Tx^{(i)})^2}{2\sigma^2}\Big].$$

2. $\theta_k$ ($k=0,1$) occurs only in the squared errors of the examples with $z^{(i)}=k$, so it is the least-squares fit on those examples:
$$\theta_k=\Big(\sum_{i:z^{(i)}=k}x^{(i)}x^{(i)T}\Big)^{-1}\sum_{i:z^{(i)}=k}x^{(i)}y^{(i)}.$$

3. $\phi$ occurs only in the first two terms, the log-likelihood of logistic regression. With $\vec z$ the vector of the $z^{(i)}$, $h$ that of the $g_i$ and $D=\mathrm{diag}\big(g_i(1-g_i)\big)$,
$$\nabla_\phi\ell=X^T(\vec z-h),\qquad H_\phi=-X^TDX .$$
Newton's method repeats $\phi\leftarrow\phi+(X^TDX)^{-1}X^T(\vec z-h)$.

**(b)**

1. With $z$ unobserved,
$$\ell=\sum_{i=1}^{m}\log\Big[(1-g_i)\,\mathcal N(y^{(i)};\theta_0^Tx^{(i)},\sigma^2)+g_i\,\mathcal N(y^{(i)};\theta_1^Tx^{(i)},\sigma^2)\Big].$$

2. **E-step.** By Bayes' rule, with $N_k=\exp\big(-(y^{(i)}-\theta_k^Tx^{(i)})^2/(2\sigma^2)\big)$ (the common constant cancels),
$$w_i=p(z^{(i)}=1\mid x^{(i)},y^{(i)})=\frac{g_iN_1}{g_iN_1+(1-g_i)N_0}.$$

3. **M-step.** Maximise $\sum_i\sum_kQ_i(k)\log p(y^{(i)},z=k\mid x^{(i)})$ with $Q_i(1)=w_i$. It is step 1 of (a) with $z^{(i)}$ replaced by $w_i$, so it splits into three problems.

4. For $\theta_k$, with $W_1=\mathrm{diag}(w_i)$ and $W_0=I-W_1$: the gradient is $X^TW_k(\vec y-X\theta_k)/\sigma^2$ and the Hessian $-X^TW_kX/\sigma^2$. The objective is quadratic, so one Newton step gives the weighted least-squares solution
$$\theta_k=(X^TW_kX)^{-1}X^TW_k\,\vec y .$$

5. For $\phi$, with $w$ the vector of the $w_i$: the gradient is $X^T(w-h)$ and the Hessian $-X^TDX$, so repeat until convergence
$$\phi\leftarrow\phi+(X^TDX)^{-1}X^T(w-h).$$
:::
