---
title: "Search Problems: FNP, TFNP and Why NP-Completeness Is the Wrong Notion"
sources: [cs364a-20]
requires: [cs/agt/pls-ppad/local-search-and-pls, cs/time-complexity/cook-levin]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 20, in our own wording; proof written out in steps. -->

Equilibrium computation asks for an equilibrium, not a yes/no answer, so the right class consists of search problems.

::: {#def-fnp .definition name="FNP and TFNP"}

An *FNP problem* is given by an NP verifier: on an instance the algorithm must output a witness (for example a satisfying assignment) if one exists, and "no" otherwise. A *reduction* between FNP problems is a pair $A,B$ of polynomial-time algorithms as for PLS: $A$ maps instances to instances and $B$ maps solutions of $A(x)$ back to solutions of $x$ (and "no" to "no"). *TFNP* ("total FNP") is the subclass in which every instance has at least one witness.

:::

The functional version of SAT is FNP-complete. PLS is contained in FNP (witnesses are local optima, checked by the third algorithm) and in TFNP (local search must stop somewhere). Computing a mixed Nash equilibrium of a bimatrix game $(A,B)$ is in FNP: a pair $(\hat x,\hat y)$ is an MNE if and only if it has no profitable *pure* deviation, equivalently each of them randomizes only over best replies, which is checkable in polynomial time; and by Nash's theorem there is an MNE with polynomial bit length, so it is in TFNP.

::: {#thm-mne-not-fnp-complete .theorem name="Megiddo–Papadimitriou"}

If computing a mixed Nash equilibrium of a bimatrix game is FNP-complete, then $\mathrm{NP}=\mathrm{coNP}$. The same holds for any TFNP problem.

:::

::: {.proof}

Suppose algorithms $A$ (formulas $\varphi\mapsto$ bimatrix game $A(\varphi)$) and $B$ (MNE of $A(\varphi)$ $\mapsto$ satisfying assignment of $\varphi$ if one exists, else "no") reduce functional SAT to the problem. Let $\varphi$ be an unsatisfiable formula.

1. Game $A(\varphi)$ has an MNE with polynomial description length (Nash's theorem, and the mixing probabilities are recovered from the support by a linear system).

2. Take any such $(\hat x,\hat y)$ as a certificate of unsatisfiability. A verifier checks (i) that $(\hat x,\hat y)$ is an MNE of the game $A(\varphi)$, computed by $A$, and (ii) that $B(\hat x,\hat y)$ outputs "no".

3. If both pass, correctness of $A$ and $B$ shows $\varphi$ is unsatisfiable. So UNSAT has short verifiable certificates, which puts a coNP-complete problem in NP. $\square$

:::

Since $\mathrm{NP}\ne\mathrm{coNP}$ is widely believed, no TFNP problem (MNE, a PNE of a congestion game) is believed FNP-complete. This is why PLS-completeness was developed as a weaker analogue.

::: {#def-syntactic-semantic .definition name="Syntactic and semantic classes"}

A complexity class is *syntactic* if membership is characterized by acceptance by a concrete machine model, so there is a generic reason for membership (P, NP, PSPACE, PLS). A class is *semantic* if membership rests on a promise that cannot be checked syntactically; TFNP is semantic: membership of MNE rests on topology (Nash's theorem), of factoring on number theory.

:::

Syntactic classes tend to have complete problems and TFNP does not seem to. The refined goal is a syntactic subclass of TFNP that contains MNE and has complete problems: this is PPAD.

::: {#fig-tfnp-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) ellipse (3.2cm and 1.7cm);
\draw[regionA] (0,-0.3) ellipse (2.4cm and 1.1cm);
\draw[regionA] (0.9,-0.4) ellipse (0.8cm and 0.45cm);
\node[lab] at (0,1.35) {FNP}; \node[lab] at (0,0.55) {TFNP};
\node[lab] at (-0.9,-0.4) {PLS}; \node[lab] at (0.9,-0.4) {PPAD};
\end{tikzpicture}
\end{center}
```

FNP contains TFNP, which contains PLS and PPAD (neither is known to contain the other). Mixed Nash equilibria of bimatrix games lie in PPAD.

:::
