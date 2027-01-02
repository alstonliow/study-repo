<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-2-q2" status="draft"}
**(a)**

1. Take $(w,b,\xi)$ feasible for the problem as stated (no sign condition on $\xi$) with some $\xi_i<0$, and replace that $\xi_i$ by $0$.

2. The constraint still holds: $y^{(i)}(w^Tx^{(i)}+b)\ge1-\xi_i>1=1+0$, so it is at least $1-0$.

3. The objective drops by $\frac C2\xi_i^2>0$.

4. Hence no point with a negative $\xi_i$ is optimal, and every feasible point is matched by one with $\xi\ge0$ that is no worse. The optimal value is the same with and without the constraints $\xi_i\ge0$.

**(b)** With multipliers $\alpha_i\ge0$,
$$\mathcal L(w,b,\xi,\alpha)=\frac12\lVert w\rVert^2+\frac C2\sum_{i=1}^{m}\xi_i^2-\sum_{i=1}^{m}\alpha_i\Big[y^{(i)}(w^Tx^{(i)}+b)-1+\xi_i\Big].$$

**(c)** $\mathcal L$ is convex in $(w,b,\xi)$, so a zero gradient gives its minimum.

1. $\nabla_w\mathcal L=w-\sum_i\alpha_iy^{(i)}x^{(i)}=0$, so $w=\sum_i\alpha_iy^{(i)}x^{(i)}$.

2. $\dfrac{\partial\mathcal L}{\partial b}=-\sum_i\alpha_iy^{(i)}=0$. (If this sum is not $0$, $\mathcal L$ is unbounded below in $b$.)

3. $\nabla_\xi\mathcal L=C\xi-\alpha=0$, so $\xi_i=\alpha_i/C$.

**(d)**

1. Put $w$ into the terms that contain it:
$$\frac12\lVert w\rVert^2-\sum_i\alpha_iy^{(i)}w^Tx^{(i)}=-\frac12\sum_{i,j}\alpha_i\alpha_jy^{(i)}y^{(j)}x^{(i)T}x^{(j)} .$$

2. Put $\xi_i=\alpha_i/C$ into its terms:
$$\frac C2\sum_i\frac{\alpha_i^2}{C^2}-\sum_i\frac{\alpha_i^2}{C}=-\frac1{2C}\sum_i\alpha_i^2 .$$

3. The dual is
$$\begin{aligned}
\max_{\alpha}\quad&\sum_{i=1}^{m}\alpha_i-\frac12\sum_{i,j=1}^{m}y^{(i)}y^{(j)}\alpha_i\alpha_jx^{(i)T}x^{(j)}-\frac1{2C}\sum_{i=1}^{m}\alpha_i^2\\
\text{s.t.}\quad&\alpha_i\ge0,\qquad\sum_{i=1}^{m}\alpha_iy^{(i)}=0 .
\end{aligned}$$

4. Compared with the hard-margin dual (@thm-svm-dual), each $K_{ii}$ has become $K_{ii}+\frac1C$; there is no upper bound $\alpha_i\le C$. The constraints of the primal are affine and can all be made strict by a large $\xi$, so strong duality holds (@thm-slater).
:::

::: {.solution for="prob-cs229hw-2-q3" status="draft"}
**(a)** Take $\alpha_i=1$ for all $i$, $b=0$ and $\tau=\epsilon/\sqrt{\log m}$ (for $m\ge2$).

1. Since $K(x^{(i)},x^{(i)})=1$, the term $j=i$ of $f(x^{(i)})$ is $y^{(i)}$, and
$$f(x^{(i)})-y^{(i)}=\sum_{j\ne i}y^{(j)}\exp\big(-\lVert x^{(j)}-x^{(i)}\rVert^2/\tau^2\big).$$

2. Each of the $m-1$ terms has absolute value at most $e^{-\epsilon^2/\tau^2}=e^{-\log m}=1/m$, so
$$\big\lvert f(x^{(i)})-y^{(i)}\big\rvert\le\frac{m-1}{m}<1 .$$

3. Then $f(x^{(i)})$ lies strictly within distance $1$ of $y^{(i)}\in\{-1,+1\}$, so it has the sign of $y^{(i)}$: every training point is classified correctly.

**(b)** No, not necessarily. With slack variables the SVM does not insist on the constraints; it trades errors against $\lVert w\rVert^2$. For small $C$, paying slack can be cheaper than fitting a point.

1. Example: one positive point among many negative ones, all far apart compared with $\tau$, so that $K_{ij}\approx0$ for $i\ne j$.

2. The dual constraint $\sum_i\alpha_iy^{(i)}=0$ gives the negative points a total weight equal to that of the positive point, which is at most $C$. Each negative point then has $\alpha_j<C$, so by the KKT conditions (@thm-soft-margin-dual) $-f(x^{(j)})\ge1$, which forces $b$ to about $-1$.

3. At the positive point $f\approx\alpha_1+b\le C-1<0$ for $C<1$: it is misclassified.

(Without slack variables the answer would be yes: by (a) the data are separable in the feature space, so the optimal margin classifier exists and separates them.)

**(c)** No, for the same reason. SMO is only a method for solving the soft-margin dual; when it has converged it returns the solution of that problem, and for an unknown, possibly very small $C$ that solution may have training errors, as in (b).
:::

::: {.solution for="prob-cs229hw-2-q4" status="draft"}
WEKA was not used here. The two classifiers were rebuilt with its default settings: multinomial naive Bayes with add-one smoothing of the word counts and of the class prior, and a linear SVM with $C=1$ on inputs scaled to $[0,1]$ over the training file (solved with scikit-learn). The figures of a WEKA run will differ a little.

**(a), (b)** Test error on `spam_test.arff` (883 emails, 436 of them spam):

| training file | emails in it | naive Bayes | SVM |
|---|---|---|---|
| `spam_train_10` | 10 | 49.7% | 41.7% |
| `spam_train_25` | 25 | 52.5% | 50.3% |
| `spam_train_50` | 50 | 5.5% | 6.9% |
| `spam_train_100` | 100 | 4.9% | 7.1% |
| `spam_train_200` | 200 | 4.1% | 5.8% |
| `spam_train_300` | 300 | 3.7% | 4.1% |
| `spam_train_400` | 400 | 3.1% | 3.9% |
| `spam_train_500` | 500 | 3.1% | 3.4% |
| `spam_train_750` | 717 | 2.6% | 2.6% |

1. With 10 or 25 emails both are useless, at about the error of guessing one class.

2. From 50 emails on, naive Bayes is already close to its best, and it stays ahead of the SVM until the two meet at the 750 file. The SVM keeps improving for longer.

3. This is the usual pattern: a generative model with strong assumptions learns from little data, while a discriminative one needs more examples but assumes less.

Two defects of the data as downloaded:

- The files with 10 and 25 emails declare one word more than the test file, which WEKA would reject; here that word was given count $0$ in the test emails.
- In the files with 1000 to 2000 emails the columns do not match those of `spam_test.arff`: trained on `spam_train_1000`, naive Bayes has 1.9% error on `spam_train_2000` but about 50% on the test file. Matching the columns by hand does not help, because about 30% of the emails in those files are then seen to be copies of test emails. They are left out.
:::
