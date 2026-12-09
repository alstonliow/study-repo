<!-- Added 2026-12-09: examples after CLRS 3e (Section 4.3, lower-order term and change of variables) in our own words. -->

::: {#exm-substitution-linear-recurrence .example name="Substitution with a lower-order term, and with a root" level="medium"}

*Problem:* (a) Show that $T(n)=3T(\lfloor n/3\rfloor)+2$ with $T(1)=T(2)=1$ satisfies $T(n)=O(n)$. (b) Solve $T(n)=T(\sqrt n)+1$ with $T(2)=1$ for $n=2^{2^k}$.

*Solution:*

*Part (a).*

1. The guess $T(n)\le cn$ gives $T(n)\le3c\lfloor n/3\rfloor+2\le cn+2$, which does not close, so subtract a lower-order term as in @thm-substitution-subtract-lower-order and guess $T(n)\le cn-d$.

2. Assume it for all $m<n$. For $n\ge3$,
   $$T(n)\le3\bigl(c\lfloor n/3\rfloor-d\bigr)+2\le cn-3d+2\le cn-d,$$
   the last step holding when $2d\ge2$, i.e. $d\ge1$.

3. Base cases $n=1,2$ (the recurrence needs $\lfloor n/3\rfloor\ge1$, so these values are given): we need $1\le c-d$ and $1\le2c-d$. Take $d=1$, $c=2$.

4. So $T(n)\le2n-1$ for all $n\ge1$. A direct table agrees: $T(1)=1$, $T(3)=5$, $T(9)=17$, $T(27)=53$, and $2n-1$ is $1,5,17,53$ for $n=1,3,9,27$, so the bound is tight at powers of $3$.

*Part (b).*

1. Write $n=2^{m}$ and $S(m)=T(2^m)$. Then $\sqrt n=2^{m/2}$, so $S(m)=S(m/2)+1$ with $S(1)=T(2)=1$.

2. Unrolling, $S(2^k)=S(2^{k-1})+1=\dots=S(1)+k=k+1$.

3. For $n=2^{2^k}$ we have $m=2^k$, so $T(n)=k+1=\lg\lg n+1$. Check: $T(2)=1$, $T(4)=2$, $T(16)=3$, $T(256)=4$, $T(65536)=5$, each obtained by taking square roots down to $2$.

4. Hence $T(n)=\Theta(\lg\lg n)$ at these values.

:::
