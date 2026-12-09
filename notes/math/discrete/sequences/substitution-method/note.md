---
title: "The Substitution Method for Recurrences"
sources: [clrs3e-4.3]
requires: [math/discrete/sequences/solving-recurrences]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 4.3, in our own words; proofs written out in steps. -->

A recurrence for the running time of a divide-and-conquer algorithm (@sec-cs-algorithms-divide-and-conquer) can be solved by guessing the form of the answer and proving the guess by induction, with the constants chosen in the proof. The guess is substituted for $T$ on the right-hand side, hence the name.

::: {#def-substitution-method .definition name="Substitution method"}

To bound the solution $T$ of a recurrence by $g$:

1. *Guess* the form of the bound, for example $T(n)\le c\,g(n)$ for all $n\ge n_0$, with $c,n_0$ still unknown.

2. *Induct*: assume the bound for all $m<n$, substitute it into the right-hand side of the recurrence to get a bound at $n$, and then choose $c$ (and $n_0$) so that the inductive step and the base cases hold.

:::

The method works for upper bounds ($O$) and lower bounds ($\Omega$) alike. It cannot invent the guess: good guesses come from recursion trees, from similar recurrences, or from proving loose bounds and tightening them.

## A first proof

::: {#thm-substitution-merge-sort .theorem name="The merge sort recurrence"}

If $T(n)=2T(\lfloor n/2\rfloor)+n$ with $T(1)=1$, then $T(n)=O(n\lg n)$.

:::

::: {.proof}

1. We prove $T(n)\le cn\lg n$ for all $n\ge2$ and a suitable $c>0$. Assume it for all $m$ with $2\le m<n$.

2. For $n\ge4$ the argument of $T$ is $\lfloor n/2\rfloor\ge2$, so the hypothesis applies and
$$\begin{aligned}T(n)&\le2\,c\lfloor n/2\rfloor\lg\lfloor n/2\rfloor+n\\&\le cn\lg(n/2)+n\\&=cn\lg n-cn+n\\&\le cn\lg n\end{aligned}$$
where the last step needs $c\ge1$. (The second line uses $\lfloor n/2\rfloor\le n/2$ and that $x\lg x$ is increasing.)

3. *Base cases.* The bound fails at $n=1$ ($T(1)=1>c\cdot1\cdot\lg1=0$), but for $n\ge4$ the recurrence does not use $T(1)$. So we take the base cases $n=2,3$ instead: $T(2)=4$ and $T(3)=5$, and $cn\lg n$ is $2c$ and $3c\lg3\ge4.75c$ at these points. Any $c\ge2$ makes both hold.

4. With $c=2$ the induction is complete, so $T(n)\le2n\lg n$ for all $n\ge2$, and $T(n)=O(n\lg n)$.

:::

The point is that the asymptotic bound is needed only from some $n_0$ on, so troublesome small cases can be replaced by others.

## Pitfalls and refinements

*Prove the exact form.* In the same recurrence, "$T(n)\le cn$" gives $T(n)\le2c\lfloor n/2\rfloor+n\le cn+n=O(n)$, which looks like a proof of $O(n)$ but is wrong: the hypothesis was $T(n)\le cn$, and $cn+n$ is not $\le cn$. The inductive step must end in the very inequality assumed.

*Strengthen the hypothesis.* A correct guess may fail to go through because the induction loses a lower-order term.

::: {#thm-substitution-subtract-lower-order .theorem name="Subtracting a lower-order term"}

If $T(n)=T(\lfloor n/2\rfloor)+T(\lceil n/2\rceil)+1$ and $T(1)=1$, then $T(n)=O(n)$; in fact $T(n)\le2n-1$.

:::

::: {.proof}

1. The direct guess $T(n)\le cn$ gives $T(n)\le c\lfloor n/2\rfloor+c\lceil n/2\rceil+1=cn+1$, which is not $\le cn$ for any $c$. We are off only by a lower-order term, so we strengthen the hypothesis to $T(n)\le cn-d$ with $d\ge0$.

2. Assume it for all $m<n$, $n\ge2$. Then
$$T(n)\le\bigl(c\lfloor n/2\rfloor-d\bigr)+\bigl(c\lceil n/2\rceil-d\bigr)+1=cn-2d+1\le cn-d,$$
the last step valid when $d\ge1$. (We subtract $d$ once for each of the two recursive terms.)

3. For $n=1$ we need $1\le c-d$. Take $d=1$, $c=2$: then $T(n)\le2n-1$ for all $n\ge1$.

:::

Subtracting a term can be easier than the weaker bound, because the inductive hypothesis supplies exactly the same stronger statement in the step.

## Changing variables

An unfamiliar recurrence can sometimes be turned into a familiar one by renaming. For $T(n)=2T(\lfloor\sqrt n\rfloor)+\lg n$, ignore the rounding and put $m=\lg n$, $S(m)=T(2^m)$. Then $T(2^m)=2T(2^{m/2})+m$ becomes
$$S(m)=2S(m/2)+m,$$
the merge sort recurrence, whose solution is $S(m)=O(m\lg m)$. Changing back,
$$T(n)=S(\lg n)=O(\lg n\,\lg\lg n).$$

A recurrence solved with a lower-order term, and one with a square root, are worked in @exm-substitution-linear-recurrence.
