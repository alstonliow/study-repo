---
id: pap-wright-2015-coordinate-descent
title: Coordinate Descent Algorithms
about: res-wright-2015-coordinate-descent
status: draft
---

## Problem

Coordinate descent, which improves one variable (or one block) at a time while holding the rest fixed, is one of the oldest optimization methods and was popular with practitioners.
Optimization researchers had long given it little attention, preferring methods with stronger guarantees.
Around 2010 that changed: large problems in machine learning and statistics, such as regularized regression, made cheap per-coordinate steps attractive, and new analyses gave randomized versions clean convergence rates.
The paper surveys what was then known, in the simplest setting that still shows the main ideas.

## Key idea

Treat coordinate descent as a family (@def-coordinate-descent) and separate its design choices: how the coordinate is picked (cyclic, randomized, or by some rule), how far to step (exact minimization, line search, or a fixed short step), and whether a nonsmooth separable term is handled by a proximal step (@sec-math-optimization-first-order-methods-coordinate-descent).
Analyse each variant with Lipschitz constants measured along coordinates, not along the full space.
Randomized selection gives simple, expected-value bounds that are often better than those known for the cyclic order (@thm-randomized-coordinate-descent-rate).

## Method

1. Problems: smooth unconstrained minimization, and a smooth term plus a separable regularizer such as the $\ell_1$ norm or box constraints (§1.1); the regularized empirical-risk problem and its Fenchel dual (@def-conjugate-function) show why coordinate steps on the dual suit many machine-learning problems.
2. Algorithms: the basic gradient step in one coordinate, its proximal version for separable regularizers (@def-proximal-operator), and the Kaczmarz method for linear equations as coordinate descent on a dual problem (§1.2, §1.3).
3. Analysis: the component, coordinate, restricted and standard Lipschitz constants and the ratios between them (§3.2); proofs of the rates of randomized coordinate descent, of the accelerated method, and of the separable regularized case (§3.3, §3.4, §3.7); and the known rate for the cyclic order (§3.6).
4. A small numerical study on convex quadratics compares cyclic order, sampling with replacement, and sampling without replacement within epochs (§3.8).
5. A review of synchronous and asynchronous parallel versions (§4).

## Results

- Randomized coordinate descent with step $1/L_{\max}$ has expected suboptimality at most $2nL_{\max}R_0^2/k$ for convex $f$, and linear convergence with factor $1-\sigma/(nL_{\max})$ per step under strong convexity (Theorem 3.1, @thm-randomized-coordinate-descent-rate).
- The accelerated randomized method improves the dependence on $\sigma/L_{\max}$ from linear to square root (Theorem 3.2), and a change of variables lets each step stay about as cheap as a plain coordinate step (§3.5).
- The bounds known for the cyclic order are worse by a factor of up to about $n$ in the worst case (Theorem 3.3, §3.6); Powell's example shows cyclic exact minimization can fail to converge for a nonconvex function (§3.1).
- With a separable regularizer and strong convexity, randomized proximal coordinate descent converges linearly at a similar rate (Theorem 3.4).
- In the experiments, all variants converged linearly even on singular problems; sampling without replacement was faster than with replacement, rarely by more than a factor of two; and in hard settings the cyclic order was slower than the randomized ones by a factor of ten or more (§3.8).

## Limitations

- The survey restricts itself to the most elementary settings: single coordinates rather than blocks in most proofs, uniform sampling, and convex problems.
- The cyclic and randomized bounds are not directly comparable: one is deterministic, the other in expectation, and the gap in the experiments was usually smaller than the gap between the bounds.
- The numerical study uses synthetic convex quadratics only, and the author states that a full computational comparison is outside its scope (§3.8).
- Parallel and asynchronous methods are reviewed rather than analysed in full; their proofs depend on assumptions about how stale the shared variables may be (§4.2).

## Impact

The survey became a standard reference for coordinate descent in machine learning, where such methods power solvers for the lasso (@def-subset-selection-lasso), support vector machines and other regularized models.
Its view of randomized coordinate descent as a stochastic-gradient method whose gradient noise vanishes at the solution (@def-stochastic-gradient-descent) connects it with the variance-reduced methods developed in the same years (@sec-math-optimization-first-order-methods-coordinate-descent).

## Reading guide

### @res-wright-2015-coordinate-descent-setting

Sets out what coordinate descent is and why it was both widely used and long neglected by researchers; the end of the introduction lists the renewed interest from data analysis.

### @res-wright-2015-coordinate-descent-formulations

The problems studied: smooth minimization, smooth plus separable regularizer, and regularized empirical risk with its dual (@def-conjugate-function).
Note the separability assumption: it is what makes one-coordinate steps possible with a regularizer.

### @res-wright-2015-coordinate-descent-algorithm-outline

Algorithm 1 is the basic step (@def-coordinate-descent); Algorithm 2 adds a proximal step for the regularizer (@sec-math-optimization-first-order-methods-coordinate-descent, @def-proximal-operator).
Read the list of choices, coordinate order and step length, since the later sections analyse each combination.

### @res-wright-2015-coordinate-descent-linear-equations

Coordinate descent on a dual of a linear system gives the Kaczmarz method, which projects onto one equation's hyperplane at a time.

### @res-wright-2015-coordinate-descent-related-methods

The link to stochastic gradient (@def-stochastic-gradient-descent): a random coordinate step is an unbiased gradient estimate, but unlike stochastic gradient it always decreases the function, and its variance goes to zero at a solution.

### @res-wright-2015-coordinate-descent-applications

A list of uses, from tomography and protein structure to sparse regression and the graphical lasso; skim it for the range of fields.

### @res-wright-2015-coordinate-descent-algorithms-and-convergence

The core of the survey: variants, their rates, and proofs kept as short as possible.

### @res-wright-2015-coordinate-descent-powell-example

A smooth nonconvex function in three variables on which cyclic exact minimization circles forever without reaching a stationary point, a warning that no general nonconvex result can be expected.

### @res-wright-2015-coordinate-descent-assumptions

Defines the Lipschitz constants along coordinates and the ratios between them; the rates that follow are stated in these constants, so keep this page at hand.

### @res-wright-2015-coordinate-descent-randomized

Theorem 3.1 and its proof (@thm-randomized-coordinate-descent-rate): a sublinear rate for convex functions and a linear one under strong convexity (@def-strong-convexity).
The proof is short and worth following line by line; the remark after it covers sampling without replacement.

### @res-wright-2015-coordinate-descent-accelerated

Nesterov's accelerated randomized method (Algorithm 4), a coordinate version of accelerated gradient methods such as @def-fista, with a better dependence on the condition number (Theorem 3.2).

### @res-wright-2015-coordinate-descent-accelerated-implementation

Accelerated steps seem to need dense vector updates; a change of variables keeps their cost close to a single coordinate update, shown for the Kaczmarz method (Algorithm 5).

### @res-wright-2015-coordinate-descent-cyclic

Theorem 3.3 gives deterministic rates for the cyclic order, worse than the randomized bounds by a factor that can reach about $n$; compare it term by term with Theorem 3.1.

### @res-wright-2015-coordinate-descent-separable-regularizer

Theorem 3.4 extends the linear rate of the randomized method to a strongly convex smooth term plus a separable convex regularizer, with a proximal step in each coordinate.

### @res-wright-2015-coordinate-descent-computational-notes

Experiments on convex quadratics built to stress the constants of §3.2: sampling without replacement beats sampling with replacement, and the cyclic order can be ten times slower or more in hard cases.

### @res-wright-2015-coordinate-descent-parallel

Introduces the two kinds of parallel coordinate descent, synchronous and asynchronous, and what synchronisation costs.

### @res-wright-2015-coordinate-descent-synchronous

Short reviews of methods that update several coordinates at once and then synchronise, and of the conditions under which their rates survive.

### @res-wright-2015-coordinate-descent-asynchronous

Each processor updates shared variables without waiting for the others, so gradients are computed from slightly stale values (Algorithm 7); convergence then depends on bounding that staleness.

### @res-wright-2015-coordinate-descent-conclusion

A paragraph: coordinate descent is now a standard tool for large data problems, with many extensions still appearing.
