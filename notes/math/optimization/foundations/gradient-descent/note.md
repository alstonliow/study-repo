---
title: "Gradient Descent"
sources: [cs221-2, cs221-3]
requires: [math/calculus/multivariable/differentiation/gradient]
aliases: [ai/machine-learning/gradient-descent]   # old ids (moved)
relations:
  related: [math/optimization/descent-newton-interior-point/descent-methods]
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lectures 2 and 3 (gradient descent), in our own wording. The descent lemma and its corollary are our own addition, to make the remark "converges for small enough learning rates" precise; proofs written out in steps. -->

<!-- Added 2026-12-24: stopping rule, standardised inputs, epochs and a decreasing step (standard practice, in our own words); the runs in example.md are our own. -->

The gradient $\nabla\text{TrainLoss}(\theta)$ points in the direction in which the training loss increases fastest (@sec-math-calculus-multivariable-differentiation-gradient). Gradient descent repeatedly takes a small step the other way.

::: {#def-gradient-descent .definition name="Gradient descent"}

Given a differentiable function $F:\mathbb{R}^p\to\mathbb{R}$ (here $F=\text{TrainLoss}$), an initial point $\theta_0$ and a *learning rate* (step size) $\eta>0$, *gradient descent* produces

$$
\begin{gathered}
\theta_{t+1}=\theta_t-\eta\,\nabla F(\theta_t),\\
t=0,1,2,\dots
\end{gathered}
$$

and stops when the gradient is small, $\lVert\nabla F(\theta_t)\rVert\le\epsilon$, or after a fixed number $T$ of steps.

:::

```{=latex}
\begin{algorithm}
\caption{Gradient descent}
\begin{algorithmic}
\INPUT Training data $\mathcal D$, initial parameters $\theta$, learning rate $\eta$, step limit $T$, tolerance $\epsilon$
\OUTPUT Parameters $\theta$
\FOR{$t=1$ \TO $T$}
    \STATE $\mathbf{g}\gets\frac{1}{\lvert\mathcal D\rvert}\sum_{(x,y)\in\mathcal D}\nabla_\theta\text{Loss}(x,y,\theta)$
    \IF{$\lVert\mathbf{g}\rVert\le\epsilon$}
        \RETURN $\theta$
    \ENDIF
    \STATE $\theta\gets\theta-\eta\,\mathbf{g}$
\ENDFOR
\RETURN $\theta$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-gradient-descent-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (5,0) node[lab,anchor=north east] {step $t$};
\draw[->] (0,0) -- (0,3.1) node[lab,anchor=north west] {$\text{TrainLoss}(\theta_t)$};
\foreach \t in {0,2,4,6,8,10} { \node[lab,tick] at ({\t*0.45},-0.25) {\t}; }
\foreach \y in {5,10,15,20} { \node[lab,tick] at (-0.3,{\y*0.12}) {\y}; }
\draw[hl] plot coordinates {(0.00,2.80) (0.45,2.03) (0.90,1.48) (1.35,1.09) (1.80,0.81) (2.25,0.61) (2.70,0.47) (3.15,0.37) (3.60,0.30) (4.05,0.25) (4.50,0.21)};
\node[dot] at (0.00,2.80) {}; \node[dot] at (0.45,2.03) {}; \node[dot] at (0.90,1.48) {}; \node[dot] at (1.35,1.09) {}; \node[dot] at (1.80,0.81) {}; \node[dot] at (2.25,0.61) {}; \node[dot] at (2.70,0.47) {}; \node[dot] at (3.15,0.37) {}; \node[dot] at (3.60,0.30) {}; \node[dot] at (4.05,0.25) {}; \node[dot] at (4.50,0.21) {};
\end{tikzpicture}
\end{center}
```

Learning curve of gradient descent on the data of @exm-linear-regression-1, from $(w,b)=(0,1)$ with $\eta=0.01$: the training loss falls from $23.33$ to $1.75$ in ten steps (the minimum is $0.21$).

:::

The learning rate trades speed against stability: a small $\eta$ makes slow progress, and a large one overshoots, so that the loss oscillates or grows. If the loss grows from one step to the next, make $\eta$ smaller and start again. All three cases are run in numbers in @exm-gradient-descent-run.

**Standardise the inputs.** If one input is measured in thousands and another in units, the loss is a long narrow valley, and a step that is safe in the steep direction is very slow in the flat one. Compute the mean $\mu_j$ and standard deviation $s_j$ of each input $j$ on the training data, replace $x_j$ by $(x_j-\mu_j)/s_j$ (drop an input with $s_j=0$), and transform new inputs with the same $\mu_j$ and $s_j$.

The next theorem says how small a learning rate is small enough.

::: {#thm-descent-lemma .theorem name="Descent lemma"}

Suppose $\nabla F$ is $L$-Lipschitz: $\lVert\nabla F(\mathbf{u})-\nabla F(\mathbf{v})\rVert\le L\lVert\mathbf{u}-\mathbf{v}\rVert$ for all $\mathbf{u},\mathbf{v}$. If $0<\eta\le1/L$, then one step of gradient descent satisfies

$$
\begin{aligned}
&F(\theta-\eta\nabla F(\theta))\\
&\quad\le F(\theta)-\frac{\eta}{2}\,\lVert\nabla F(\theta)\rVert^2 .
\end{aligned}
$$

:::

::: {.proof}

1. Write $\mathbf{g}=\nabla F(\theta)$ and $\mathbf{d}=-\eta\mathbf{g}$. The function $\phi(s)=F(\theta+s\mathbf{d})$ has $\phi'(s)=\nabla F(\theta+s\mathbf{d})\cdot\mathbf{d}$, so
$$
\begin{aligned}
&F(\theta+\mathbf{d})-F(\theta)\\
&\quad=\int_0^1\nabla F(\theta+s\mathbf{d})\cdot\mathbf{d}\,ds .
\end{aligned}
$$

2. Split the integrand as $\mathbf{g}\cdot\mathbf{d}+\bigl(\nabla F(\theta+s\mathbf{d})-\mathbf{g}\bigr)\cdot\mathbf{d}$. By the Cauchy–Schwarz inequality and the Lipschitz condition, the second term is at most $Ls\lVert\mathbf{d}\rVert^2$.

3. Integrating over $s\in[0,1]$,
$$
\begin{aligned}
&F(\theta+\mathbf{d})-F(\theta)\\
&\quad\le\mathbf{g}\cdot\mathbf{d}+\frac{L}{2}\lVert\mathbf{d}\rVert^2\\
&\quad=-\eta\lVert\mathbf{g}\rVert^2+\frac{L\eta^2}{2}\lVert\mathbf{g}\rVert^2.
\end{aligned}
$$

4. Since $L\eta\le1$, the right side is at most $-\eta\lVert\mathbf{g}\rVert^2+\frac{\eta}{2}\lVert\mathbf{g}\rVert^2=-\frac{\eta}{2}\lVert\mathbf{g}\rVert^2$.

:::

::: {#fig-gradient-descent-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (6.4,0) node[lab, right] {$w$};
\draw[emph, domain=0.2:6.2, samples=80, smooth, variable=\x] plot ({\x}, {0.15*(\x-3.5)^2+0.3*sin(deg(1.5*\x))+0.8});
\draw[hl, domain=0.2:3.3, samples=80, smooth, variable=\x] plot ({\x}, {1.720+-0.857*(\x-1.4)+0.5*(\x-1.4)^2});
\node[dot] at (1.4,1.720) {};
\draw (1.4,0) -- (1.4,-0.08) node[tick, below] {$w$};
\node[hl dot] at (2.26,1.353) {};
\draw (2.26,0) -- (2.26,-0.08) node[tick, below] {$w-\eta\nabla f$};
\end{tikzpicture}
\end{center}
```

The descent lemma: a function with $L$-Lipschitz gradient lies below the parabola $f(w)+\nabla f(w)(v-w)+\tfrac L2(v-w)^2$. The step $\eta=1/L$ moves to the parabola's minimum, which is guaranteed to lower $f$

:::

::: {#cor-gradient-descent-stationary .corollary name="Gradient descent finds small gradients"}

Under the hypotheses of @thm-descent-lemma, if $F$ is bounded below by $F^*$, then the iterates of gradient descent satisfy

$$
\begin{aligned}
&\min_{0\le t<T}\lVert\nabla F(\theta_t)\rVert^2\\
&\quad\le\frac{2\,\bigl(F(\theta_0)-F^*\bigr)}{\eta\,T}.
\end{aligned}
$$

:::

::: {.proof}

1. By @thm-descent-lemma, $\frac{\eta}{2}\lVert\nabla F(\theta_t)\rVert^2\le F(\theta_t)-F(\theta_{t+1})$ for every $t$.

2. Summing over $t=0,\dots,T-1$, the right sides telescope to $F(\theta_0)-F(\theta_T)\le F(\theta_0)-F^*$.

3. The left side is at least $T\cdot\frac{\eta}{2}\min_t\lVert\nabla F(\theta_t)\rVert^2$; dividing by $T\eta/2$ gives the bound.

:::

The corollary only promises a point where the gradient is nearly zero. For a convex training loss, such as the squared loss of linear regression or the logistic loss, a point with zero gradient is a global minimum, and with $\eta\le1/L$ the loss converges to the minimum value if a minimum is attained (not proved here). The training loss of a neural network is not convex, and there is no such guarantee, although gradient descent works well in practice. On the data of @exm-linear-regression-1 the Hessian (@def-hessian-matrix) is the constant matrix $\begin{bmatrix}14&14/3\\14/3&2\end{bmatrix}$, whose largest eigenvalue gives $L\approx15.6$, so any $\eta\le0.064$ is safe.

::: {#def-stochastic-gradient-descent .definition name="Stochastic gradient descent"}

*Stochastic gradient descent* (SGD) replaces the full gradient in each step by the average gradient over a *minibatch* $B\subseteq\mathcal D$ drawn at random (in the extreme, a single example):

$$
\begin{aligned}
&\theta\gets\theta-\\
&\quad\eta\,\frac{1}{\lvert B\rvert}\sum_{(x,y)\in B}\nabla_\theta\text{Loss}(x,y,\theta).
\end{aligned}
$$

The minibatch gradient is an unbiased estimate of $\nabla\text{TrainLoss}(\theta)$ and costs $\lvert B\rvert$ instead of $\lvert\mathcal D\rvert$ gradient evaluations.

:::

A program usually goes through the data in *epochs*: it shuffles the examples and takes the batches in that order, so each example is used once per epoch. With a fixed $\eta$ the iterates keep jumping around the minimum, so $\eta$ is made smaller from epoch to epoch, for example $\eta_e=\eta_0/(1+e)$ in epoch $e=0,1,\dots$ It stops after a set number of epochs, or when the loss on held-out data no longer falls (@def-test-error).

```{=latex}
\begin{algorithm}
\caption{Stochastic gradient descent}
\begin{algorithmic}
\INPUT Training data $\mathcal D$, initial parameters $\theta$, first learning rate $\eta_0$, batch size $m$, number of epochs $E$
\OUTPUT Parameters $\theta$
\FOR{$e=0,1,\dots,E-1$}
    \STATE shuffle $\mathcal D$
    \STATE $\eta\gets\eta_0/(1+e)$
    \FOR{each next block $B$ of at most $m$ examples of $\mathcal D$}
        \STATE $\theta\gets\theta-\eta\,\frac{1}{\lvert B\rvert}\sum_{(x,y)\in B}\nabla_\theta\text{Loss}(x,y,\theta)$
    \ENDFOR
\ENDFOR
\RETURN $\theta$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-gradient-descent-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0.5) -- (4.3,0.5) node[lab,anchor=north east] {$w$};
\draw[->] (0,0.5) -- (0,4.0) node[lab,anchor=north west] {$b$};
\foreach \w in {1,2} { \node[lab,tick] at ({\w*1.6},0.25) {\w}; }
\foreach \b in {1,2,3} { \node[lab,tick] at (-0.25,{\b*1.0}) {\b}; }
\draw[faint] (0.00,1.00) -- (3.84,1.60) -- (3.71,1.56) -- (3.65,1.54) -- (3.68,1.56) -- (3.70,1.57) -- (3.72,1.58) -- (3.73,1.59) -- (3.74,1.60) -- (3.75,1.61) -- (1.20,1.21) -- (2.25,1.54) -- (2.14,1.52) -- (2.72,1.70) -- (3.01,1.79) -- (1.53,1.56) -- (2.56,1.72) -- (2.91,1.83) -- (3.08,1.88) -- (3.17,1.91) -- (1.36,1.63) -- (1.60,1.78) -- (2.38,1.90) -- (1.84,1.81) -- (2.00,1.92) -- (2.51,2.08) -- (1.65,1.94) -- (2.29,2.14) -- (2.36,2.18) -- (1.67,2.08) -- (2.15,2.15);
\draw[hl] (0.00,1.00) -- (1.97,1.47) -- (2.39,1.60) -- (2.47,1.66) -- (2.47,1.70) -- (2.45,1.74) -- (2.43,1.77) -- (2.42,1.81) -- (2.40,1.84) -- (2.38,1.87) -- (2.36,1.90) -- (2.34,1.94) -- (2.33,1.97) -- (2.31,2.00) -- (2.29,2.03) -- (2.28,2.06) -- (2.26,2.09) -- (2.25,2.11) -- (2.23,2.14) -- (2.22,2.17) -- (2.20,2.20) -- (2.19,2.22) -- (2.17,2.25) -- (2.16,2.27) -- (2.15,2.30) -- (2.13,2.32) -- (2.12,2.34) -- (2.11,2.37) -- (2.10,2.39) -- (2.08,2.41) -- (2.07,2.43);
\node[dot] at (0,1) {};
\node[hl dot] at (1.49,3.50) {};
\node[lab,anchor=west] at (1.59,3.50) {minimizer};
\node[lab,anchor=west] at (2.6,1.2) {GD (solid), SGD (faint)};
\end{tikzpicture}
\end{center}
```

Thirty steps in parameter space on the data of @exm-linear-regression-1 from $(w,b)=(0,1)$: gradient descent with $\eta=0.05$ (solid) and stochastic gradient descent with one random example per step and $\eta=0.05$ (faint), which zigzags around the same path. Both head towards the minimizer $(\frac{13}{14},\frac72)$ along a long, flat valley of the loss.

:::

Deep learning mostly uses refinements of SGD that adapt the step for each parameter, such as Adam, or that orthogonalize the update of each weight matrix, such as Muon. They keep the outline above: estimate a gradient on a minibatch, then step against it.
