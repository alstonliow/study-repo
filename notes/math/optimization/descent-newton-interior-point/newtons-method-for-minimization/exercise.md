::: {.problem #prob-cs229hw-1-q1 origin="external" source="cs229hw-1-q1"}
**Newton’s method for computing least squares**

In this problem, we will prove that if we use Newton’s method solve the least squares optimization problem, then we only need one iteration to converge to $\theta^*$.

(a) Find the Hessian of the cost function $J(\theta)=\frac12\sum_{i=1}^{m}(\theta^Tx^{(i)}-y^{(i)})^2$.

(b) Show that the first iteration of Newton’s method gives us $\theta^\star=(X^TX)^{-1}X^T\vec y$, the solution to our least squares problem.
:::
