::: {.problem #prob-mit1806s10-8-q6 origin="external" source="mit1806s10-8-q6"}
(a) Find a symmetric matrix $\begin{bmatrix}1&b\\b&1\end{bmatrix}$ that has a negative eigenvalue.

(b) How do you know it must have a negative pivot?

(c) How do you know it can't have two negative eigenvalues?
:::

::: {.problem #prob-mit1806s10-8-q7 origin="external" source="mit1806s10-8-q7"}
Here is a quick "proof" that the eigenvalues of all real matrices are real:
$$\textbf{False proof}\qquad A\mathbf{x}=\lambda\mathbf{x}\text{ gives }\mathbf{x}^{\mathsf T}A\mathbf{x}=\lambda\mathbf{x}^{\mathsf T}\mathbf{x}\text{ so }\lambda=\frac{\mathbf{x}^{\mathsf T}A\mathbf{x}}{\mathbf{x}^{\mathsf T}\mathbf{x}}\text{ is real.}$$
Find the flaw in this reasoning—a hidden assumption that is not justified. You could test those steps on the 90-degree rotation matrix $[0,-1;\ 1,0]$ with $\lambda=i$ and $\mathbf{x}=(i,1)$.
:::

::: {.problem #prob-mit1806s10-8-q8 origin="external" source="mit1806s10-8-q8"}
Which of these classes of matrices do $A$ and $B$ belong to: Invertible, orthogonal, projection, permutation, diagonalizable, Markov?
$$A=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}\qquad B=\frac13\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}.$$
Which of these factorizations are possible for $A$ and $B$: $LU$, $QR$, $S\Lambda S^{-1}$, $Q\Lambda Q^{\mathsf T}$?
:::

::: {.problem #prob-mit1806s10-8-q10 origin="external" source="mit1806s10-8-q10"}
If $\lambda_{\max}$ is the largest eigenvalue of a symmetric matrix $A$, no diagonal entry can be larger tha $\lambda_{\max}$. What is the first entry $a_{11}$ of $A=Q\Lambda Q^{\mathsf T}$? Show why $a_{11}\le\lambda_{\max}$.
:::

::: {.problem #prob-mit1806s10-9-q7 origin="external" source="mit1806s10-9-q7"}
Write down the 5 by 5 sine matrix $S$ from Worked Example 6.5 D, containing the eigenvectors of $K$ when $n=5$ and $h=1/6$. Multiply $K$ times $S$ to see the five positive eigenvalues.

Their sum should equal the trace 10. Their product should be $\det K=6$.

*Note (these notes):* $K$ is the $5\times5$ matrix with $2$ on the diagonal and $-1$ just above and below it; the sine matrix has entries $S_{jk}=\sin(jk\pi h)=\sin(jk\pi/6)$.
:::

::: {.problem #prob-mit18065ps-6-q1 origin="external" source="mit18065ps-6-q1"}
A symmetric matrix $S=S^{\mathsf T}$ has orthonormal eigenvectors $\mathbf{v}_1$ to $\mathbf{v}_n$. Then any vector $\mathbf{x}$ can be written as a combination $\mathbf{x}=c_1\mathbf{v}_1+\dots+c_n\mathbf{v}_n$. Explain these two formulas :
$$\mathbf{x}^{\mathsf T}\mathbf{x}=c_1^2+\dots+c_n^2\qquad \mathbf{x}^{\mathsf T}S\mathbf{x}=\lambda_1c_1^2+\dots+\lambda_nc_n^2 .$$
:::

::: {.problem #prob-mit18s096finps-1-q9 origin="external" source="mit18s096finps-1-q9"}
A matrix $A$ is positive semi-definite if
$$v^TAv\ge0$$
for all non-zero vectors $v$. Prove that for all symmetric positive semi-definite matrices $A$, there exists an orthonormal matrix $U$ such that
$$D=U^TAU$$
is a diagonal matrix such that all diagonal entries are non-negative.
:::
