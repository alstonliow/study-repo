<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-factor-analysis-one-factor .example name="One factor behind three variables"}

*Problem:* centred data in $\mathbb R^3$ have the empirical covariance
$$
S=\begin{pmatrix}5&2&2\\2&2&1\\2&1&3\end{pmatrix}.
$$
Fit one factor by EM, starting from $\Lambda=(1,1,1)^{\mathsf T}$ and $\Psi=I$.

*Solution:* with $\mathbf m_i=B\tilde{\mathbf x}^{(i)}$ and $B=G\Lambda^{\mathsf T}\Psi^{-1}$, both sums of the M-step depend on the data only through $S$: $\frac1N\sum_i\tilde{\mathbf x}^{(i)}\mathbf m_i^{\mathsf T}=SB^{\mathsf T}$ and $\frac1N\sum_i\mathbf m_i\mathbf m_i^{\mathsf T}=BSB^{\mathsf T}$.

1. *E-step.* $G=(1+3)^{-1}=\frac14$ and $B=(\frac14,\frac14,\frac14)$.

2. *M-step, loadings.* $SB^{\mathsf T}=\frac14(9,5,6)^{\mathsf T}=(2.25,1.25,1.5)^{\mathsf T}$ and $BSB^{\mathsf T}+G=\frac{20}{16}+\frac14=1.5$. So $\Lambda=(1.5,\,0.833,\,1)^{\mathsf T}$.

3. *M-step, noise.* $\Psi=\operatorname{diag}(5-1.5\cdot2.25,\ 2-0.833\cdot1.25,\ 3-1\cdot1.5)=\operatorname{diag}(1.625,\,0.958,\,1.5)$.

4. Repeat:

   | iterations | $\Lambda$ | $\Psi$ | log-likelihood per point |
   |---|---|---|---|
   | $0$ | $1,\ 1,\ 1$ | $1,\ 1,\ 1$ | $-5.950$ |
   | $1$ | $1.5,\ 0.833,\ 1$ | $1.625,\ 0.958,\ 1.5$ | $-5.582$ |
   | $2$ | $1.639,\ 0.906,\ 1.005$ | $1.663,\ 0.979,\ 1.745$ | $-5.556$ |
   | $10$ | $1.898,\ 1.027,\ 1.013$ | $1.338,\ 0.928,\ 1.957$ | $-5.541$ |
   | $100$ | $1.998,\ 1.001,\ 1.001$ | $1.007,\ 0.999,\ 1.999$ | $-5.539$ |

The limit is $\Lambda=(2,1,1)^{\mathsf T}$, $\Psi=\operatorname{diag}(1,1,2)$, and there $\Lambda\Lambda^{\mathsf T}+\Psi=S$ exactly. The likelihood grows in every step, fast at first and then slowly, as is typical of EM. The model has $3+3$ numbers for the $6$ different entries of $S$, so an exact fit is possible here; in higher dimensions it usually is not.

:::
