---
title: "The Generalized Adversary Bound"
sources: [dewolfqc-12]
requires: [cs/quantum-query-complexity/adversary-method, math/linear-algebra/matrix-methods/matrix-norms]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 12 (The generalized adversary bound; The dual), in our own wording. The two claims that the source leaves to exercises are proved here in our own way; strong duality and the dual SDP are cited. -->

Ambainis's bound gives non-optimal results for some functions, for instance for distinguishing 2-to-1 from 1-to-1 inputs. Allowing negative weights on the pairs of inputs gives the generalized (negative-weights) adversary bound of Høyer, Lee and Špalek, which turns out to be optimal for every Boolean function.

::: {#def-adversary-matrix .definition name="Adversary matrix and progress measure"}

Let $f:\mathcal D\to\{0,1\}$ with $\mathcal D\subseteq\{0,1\}^N$. An *adversary matrix* is a real symmetric $|\mathcal D|\times|\mathcal D|$ matrix $\Gamma$ with $\Gamma_{xy}=0$ whenever $f(x)=f(y)$ (entries may be negative). Let $\Gamma_i$ be $\Gamma$ with the entries $\Gamma_{xy}$ set to $0$ whenever $x_i=y_i$. For a unit vector $\alpha\in\mathbb C^{\mathcal D}$ and the states $|\psi_x^t\rangle$ of a $T$-query algorithm after $U_t$ on input $x$, the progress measure is

$$
S_t=\sum_{x,y\in\mathcal D}\Gamma_{xy}\,\alpha_x^*\alpha_y\,\langle\psi_x^t|\psi_y^t\rangle .
$$

:::

::: {#fig-generalized-adversary-bound-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,4} \foreach \j in {0,...,4} { \node[cell frame] at (\i*0.62,-\j*0.62) {$0$}; }
\foreach \i in {1,...,4} { \node[hl cell] at (\i*0.62,0) {$1$}; \node[hl cell] at (0,-\i*0.62) {$1$}; }
\node[lab, align=left, anchor=west] at (3.2,-1.2) {$\Gamma$ for search on $\{0^N,e_1,\ldots,e_4\}$:\\ $\lVert\Gamma\rVert\ge\sqrt N$, $\lVert\Gamma_i\rVert=1$};
\end{tikzpicture}
\end{center}
```

The adversary matrix for search: the weight $1$ sits only between $0^N$ and each $e_j$.

:::

At the start all $|\psi_x^0\rangle$ coincide, so $S_0=\alpha^*\Gamma\alpha$, and the best choice of $\alpha$ (a top eigenvector) gives $|S_0|=\lVert\Gamma\rVert$, the operator norm.

::: {#lem-adversary-final .lemma name="The final progress is small"}

If the algorithm errs with probability at most $\varepsilon<1/2$ on every input, then $|S_T|\le2\sqrt{\varepsilon(1-\varepsilon)}\,\lVert\Gamma\rVert$.

:::

::: {.proof}

1. Let $P$ project onto the accepting outcome and $Q=I-P$. For $f(x)=0$, $\lVert P\psi_x^T\rVert^2\le\varepsilon$; for $f(y)=1$, $\lVert Q\psi_y^T\rVert^2\le\varepsilon$.

2. Only pairs with $f(x)\ne f(y)$ contribute; by symmetry $S_T=2\,\mathrm{Re}\sum_{f(x)=0,f(y)=1}\Gamma_{xy}\alpha_x^*\alpha_y\langle\psi_x|\psi_y\rangle$, and $\langle\psi_x|\psi_y\rangle=\langle P\psi_x|P\psi_y\rangle+\langle Q\psi_x|Q\psi_y\rangle$.

3. With $a^P_x=\alpha_xP\psi_x$, $a^Q_x=\alpha_xQ\psi_x$, and likewise $b^P_y,b^Q_y$, the Cauchy–Schwarz inequality for the form $\Gamma$ gives $\bigl|\sum\Gamma_{xy}\langle a_x^P|b_y^P\rangle\bigr|\le\lVert\Gamma\rVert\,\lVert a^P\rVert\lVert b^P\rVert$, and similarly for $Q$. Let $p_0=\sum_{f(x)=0}|\alpha_x|^2$, $p_1=1-p_0$, and write $\lVert a^P\rVert^2=s_ap_0$, $\lVert a^Q\rVert^2=(1-s_a)p_0$, $\lVert b^P\rVert^2=s_bp_1$, $\lVert b^Q\rVert^2=(1-s_b)p_1$, with $s_a\le\varepsilon$ and $s_b\ge1-\varepsilon$.

4. The sum of the two terms is at most $\lVert\Gamma\rVert\sqrt{p_0p_1}\bigl(\sqrt{s_as_b}+\sqrt{(1-s_a)(1-s_b)}\bigr)$. Writing $s_a=\sin^2\theta_a$, $s_b=\sin^2\theta_b$ the bracket is $\cos(\theta_b-\theta_a)$, and $\theta_b-\theta_a\ge\pi/2-2\theta_0$ for $\sin^2\theta_0=\varepsilon$, so it is at most $\sin2\theta_0=2\sqrt{\varepsilon(1-\varepsilon)}$.

5. With $\sqrt{p_0p_1}\le1/2$ and the factor $2$ from step 2 we obtain the claim. $\square$

:::

For $\varepsilon=1/3$ this gives $|S_T|<0.95\lVert\Gamma\rVert$.

::: {#lem-adversary-step .lemma name="One query changes the progress little"}

For all $t$, $|S_t-S_{t+1}|\le2\max_{i}\lVert\Gamma_i\rVert$.

:::

::: {.proof}

1. Since $U_{t+1}$ is unitary, $\langle\psi_x^{t+1}|\psi_y^{t+1}\rangle=\langle\psi_x^t|O_xO_y|\psi_y^t\rangle$, and $O_xO_y$ maps $|i,b,w\rangle\mapsto|i,b\oplus x_i\oplus y_i,w\rangle$. So $I-O_xO_y=\sum_{i:x_i\ne y_i}\Pi_i\otimes(I-X)$, where $\Pi_i$ projects on query index $i$ and $X$ is the bit flip on the query bit.

2. Hence $S_t-S_{t+1}=\sum_i\sum_{x,y}(\Gamma_i)_{xy}\langle\alpha_x\Pi_i\psi_x|(I-X)|\alpha_y\Pi_i\psi_y\rangle$, since $\Gamma_{xy}[x_i\ne y_i]=(\Gamma_i)_{xy}$.

3. For fixed $i$ this form is at most $\lVert\Gamma_i\rVert\cdot\sqrt{a_i}\cdot2\sqrt{a_i'}$ with $a_i=\sum_x|\alpha_x|^2\lVert\Pi_i\psi_x\rVert^2$ and $a_i'$ the same for $y$ (using $\lVert I-X\rVert\le2$), and $\sum_ia_i=\sum_ia_i'=1$ because $\sum_i\Pi_i=I$.

4. Summing over $i$ and using Cauchy–Schwarz, $\sum_i\sqrt{a_ia_i'}\le1$, so $|S_t-S_{t+1}|\le2\max_i\lVert\Gamma_i\rVert$. $\square$

:::

::: {#thm-generalized-adversary .theorem name="Generalized adversary bound (Høyer–Lee–Špalek)"}

Every quantum algorithm that computes $f:\mathcal D\to\{0,1\}$ with worst-case error at most $\varepsilon$ makes at least

$$
\Bigl(\frac12-\sqrt{\varepsilon(1-\varepsilon)}\Bigr)\frac{\lVert\Gamma\rVert}{\max_i\lVert\Gamma_i\rVert}
$$

queries, for every adversary matrix $\Gamma$.

:::

::: {.proof}

1. By @lem-adversary-final, $(1-2\sqrt{\varepsilon(1-\varepsilon)})\lVert\Gamma\rVert\le|S_0|-|S_T|\le\sum_{t<T}|S_t-S_{t+1}|$.

2. By @lem-adversary-step the right side is at most $2T\max_i\lVert\Gamma_i\rVert$. Divide. $\square$

:::

::: {#exm-generalized-adversary-search .example name="Search"}

For $\mathcal D=\{0^N,e_1,\dots,e_N\}$ let $\Gamma$ have $\Gamma_{0^N,e_j}=\Gamma_{e_j,0^N}=1$ and all other entries $0$. Then $\lVert\Gamma\rVert\ge\lVert\Gamma(1,0,\dots,0)^T\rVert=\sqrt N$, while each $\Gamma_i$ is the $2\times2$ matrix $X$ padded with zeros, so $\lVert\Gamma_i\rVert=1$. We get $\Omega(\sqrt N)$ again.

:::

Ambainis's bound is the special case where the weights come from a relation $R$: put $\Gamma_{xy}=1/\sqrt{d_xd_y}$ for $(x,y)\in R$ or $(y,x)\in R$, where $d_x$ is the number of partners of $x$. With $v=(\sqrt{d_x})_x$, $\lVert v\rVert^2=2|R|$ and $\lVert\Gamma\rVert\ge v^T\Gamma v/\lVert v\rVert^2=1$, and $\lVert\Gamma_i\rVert\le\sqrt{\ell_0\ell_1/(m_0m_1)}$ by a bound on entrywise products of non-negative matrices (cited, Špalek–Szegedy), reproducing @thm-ambainis-adversary.

::: {#def-adv-bound .definition name="The generalized adversary bound ADV±"}

$\mathrm{ADV}^\pm(f)$ is the optimal value of the semidefinite program

$$
\max\ \lVert\Gamma\rVert\quad\text{s.t.}\quad\lVert\Gamma_i\rVert\le1\ \ \forall i,\ \ \Gamma\text{ symmetric},\ \ \Gamma_{xy}=0\text{ if }f(x)=f(y).
$$

Since $\lVert\Gamma_i\rVert\le1$ means $-I\preceq\Gamma_i\preceq I$, this is an SDP. By strong duality (cited) its optimal value equals that of the dual minimisation problem over vectors $u_{xj},v_{xj}$:

$$
\min\ \max_{x\in\mathcal D}\max\Bigl(\sum_j\lVert u_{xj}\rVert^2,\ \sum_j\lVert v_{xj}\rVert^2\Bigr)\quad\text{s.t.}\quad\sum_{j:x_j\ne y_j}\langle u_{xj}|v_{yj}\rangle=[f(x)\ne f(y)]\ \ \forall x,y\in\mathcal D .
$$

:::

A feasible primal solution is a lower bound on $\mathrm{ADV}^\pm(f)$, and by @thm-generalized-adversary on the query complexity; a feasible dual solution is an upper bound on $\mathrm{ADV}^\pm(f)$, and by @thm-adversary-upper-bound even an algorithm. The easy half of duality is @prob-dewolfqc-12-q4 (weak duality).
