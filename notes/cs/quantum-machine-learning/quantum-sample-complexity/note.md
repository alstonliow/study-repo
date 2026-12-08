---
title: "Sample Complexity of Quantum Learning"
sources: [dewolfqc-19]
requires: [cs/quantum-machine-learning/fourier-sampling-and-quantum-examples, ai/learning-theory/vc-dimension]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 19 (Learning from quantum examples under all distributions; learning quantum states), in our own wording. All results are cited. -->

Fourier sampling helps for one fixed distribution. In the distribution-independent PAC model, which asks for a learner working for every $D$, quantum examples turn out to be no more useful than classical ones, up to constants.

::: {#thm-pac-sample-complexity .theorem name="Sample complexity of PAC learning (classical)"}

The number of examples necessary and sufficient for $(\varepsilon,\delta)$-PAC learning a class $\mathcal C$ is

$$
m=\Theta\Big(\frac{\mathrm{VCdim}(\mathcal C)}{\varepsilon}+\frac{\log(1/\delta)}{\varepsilon}\Big),
$$

where the VC dimension is the size of a largest set shattered by $\mathcal C$ (@def-vc-dimension).

:::

This is the classical result of Blumer et al. and Hanneke (cited); the VC-dimension upper bound is @cor-vc-sample-complexity.

::: {#thm-quantum-pac-sample-complexity .theorem name="Quantum examples do not reduce the sample complexity (Arunachalam and de Wolf)"}

The same expression $\Theta\big(\frac{\mathrm{VCdim}(\mathcal C)+\log(1/\delta)}{\varepsilon}\big)$ is the number of quantum examples necessary and sufficient for distribution-independent $(\varepsilon,\delta)$-PAC learning of $\mathcal C$.

:::

Sufficiency is immediate: measure each quantum example in the computational basis and run the best classical learner. Necessity is proved (cited) by reducing a quantum measurement problem to PAC learning from quantum examples and bounding the number of copies the measurement problem requires. So quantum examples help for specific distributions such as the uniform one, but not in the worst case over $D$.

## Learning quantum states from classical data

PAC learning extends to real-valued targets $f:\mathcal X\to[0,1]$: $h$ is approximately correct if $\Pr_{x\sim D}[|f(x)-h(x)|>\gamma]\le\varepsilon$. Take $\mathcal X$ to be the set of measurement elements $M$ (psd, $\lVert M\rVert\le1$) of an $n$-qubit space, and for an unknown $n$-qubit state $\rho$ let $f(M)=\mathrm{Tr}(M\rho)$, the probability of the outcome $M$ in a POVM containing it (@def-povm).

::: {#thm-learning-quantum-states .theorem name="Learnability of quantum states (Aaronson)"}

The class of all such functions $f_\rho$ is PAC learnable from $O(n)$ classical examples $(M,\mathrm{Tr}(M\rho))$, with a polynomial dependence on $1/\gamma$ and $1/\varepsilon$, though with exponential time complexity.

:::

One does not learn $\rho$ itself but how to predict measurement probabilities. Learning $\rho$ to small trace distance needs exponentially many (in $n$) copies of $\rho$ (Haah et al., O'Donnell and Wright; cited), so the weaker goal is exponentially cheaper in samples. Positive results for learning specific classes of states, such as stabilizer states and states with few $T$-gates, also exist.
