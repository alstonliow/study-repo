<!-- Added 2026-12-09: examples after Sipser 3e (Example 10.19 and 10.20) in our own words. -->

::: {#exm-alternating-examples .example name="Two languages in AP" level="medium"}

*Problem:* A formula is a *tautology* if it is $1$ on every assignment; let $\mathit{TAUT}=\{\langle\varphi\rangle:\varphi\text{ is a tautology}\}$. Call a formula *minimal* if no shorter formula is equivalent to it, and let $\mathit{MIN\text{-}FORMULA}=\{\langle\varphi\rangle:\varphi\text{ is minimal}\}$. Show that both are in AP (@def-atime-aspace), and that the second is in $\Pi_2\mathrm P$ (@def-polynomial-hierarchy).

*Solution:*

1. *TAUT.* On input $\langle\varphi\rangle$, universally branch over all assignments to the variables of $\varphi$ (one bit per variable, so a polynomial number of branching steps). On each branch evaluate $\varphi$ and accept iff the value is $1$. The root is accepting iff all children are, i.e. iff every assignment satisfies $\varphi$. All branches take polynomial time, so $\mathit{TAUT}\in\mathrm{AP}$. This uses only universal steps, one run, so it is a $\Pi_1$ computation: $\mathit{TAUT}\in\mathrm{coNP}$.

2. *MIN-FORMULA.* A formula $\varphi$ is minimal iff for every formula $\psi$ shorter than $\varphi$ there is an assignment on which $\varphi$ and $\psi$ differ. On input $\langle\varphi\rangle$:

    a. universally branch over all formulas $\psi$ with $|\psi|<|\varphi|$;

    b. existentially branch over an assignment to the variables;

    c. evaluate $\varphi$ and $\psi$ on it; accept iff the values differ.

3. By the acceptance rule of @def-alternating-tm the root accepts iff for all $\psi$ there is an assignment separating $\psi$ from $\varphi$, that is, iff $\varphi$ is minimal. Each branch is polynomial in $|\varphi|$, so the language is in AP. The branching has one universal run followed by one existential run, starting with universal steps: it is a $\Pi_2$ computation, so $\mathit{MIN\text{-}FORMULA}\in\Pi_2\mathrm P$.

:::
