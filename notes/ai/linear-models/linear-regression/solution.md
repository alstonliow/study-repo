<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-1-q3" status="draft"}
**(a)**

1. Row $i$ of $X\Theta$ is $x^{(i)T}\Theta=(\Theta^Tx^{(i)})^T$, so $(X\Theta-Y)_{ij}=(\Theta^Tx^{(i)})_j-y^{(i)}_j$.

2. For any matrix $A$, $\sum_{i,j}A_{ij}^2=\operatorname{tr}(A^TA)$. Hence
$$J(\Theta)=\frac12\operatorname{tr}\big((X\Theta-Y)^T(X\Theta-Y)\big).$$

**(b)**

1. Let $\theta_j$ and $\vec y_j$ be column $j$ of $\Theta$ and of $Y$. Column $j$ of $X\Theta$ is $X\theta_j$, so
$$J(\Theta)=\sum_{j=1}^{p}\frac12\lVert X\theta_j-\vec y_j\rVert^2 .$$

2. The $j$th term contains only $\theta_j$, so each term is minimised on its own. Its gradient is $X^T(X\theta_j-\vec y_j)$ and it is convex, so its minimisers solve the normal equations $X^TX\theta_j=X^T\vec y_j$ (@thm-least-squares-normal-equations).

3. Putting the $p$ columns side by side gives $X^TX\,\Theta=X^TY$, and when $X^TX$ is invertible
$$\Theta=(X^TX)^{-1}X^TY .$$

**(c)** They are the same. The $j$th separate problem is exactly the $j$th term of step 1 in (b), so its solution $(X^TX)^{-1}X^T\vec y_j$ is column $j$ of the multivariate $\Theta$. With this cost function nothing is gained by fitting the outputs together, because no term couples two of them.
:::
