<!-- Added 2026-12-09: examples after Sipser 3e (Example 9.2, Example 9.9) in our own words. -->

::: {#exm-space-constructible-square .example name="The square is space constructible" level="easy"}

*Problem:* Show that $f(n)=n^2$ is space constructible (@def-space-constructible).

*Solution:*

1. On input $1^n$ the machine sweeps over the input and keeps a binary counter on its work tape, adding $1$ per symbol. After the sweep the counter holds $n$ in binary, in $\lceil\log_2(n+1)\rceil$ cells.

2. It then multiplies this number by itself with the schoolbook method on binary numbers, writing the product $n\cdot n$ in binary. All numbers involved have at most $2\log_2 n+2$ bits, so the work space is $O(\log n)$.

3. The total space used is $O(n)$ when the input tape is counted, which is within $O(f(n))=O(n^2)$. So $n^2$ is space constructible.

:::

::: {#exm-time-constructible-root .example name="A time constructible function between linear and quadratic" level="medium"}

*Problem:* Show that $t(n)=\lfloor n\sqrt n\rfloor$ is time constructible (@def-space-constructible).

*Solution:*

1. Count the input in binary: move a counter along the tape and add $1$ at every input cell. An increment costs $O(\log n)$ steps, so this phase takes $O(n\log n)$ steps.

2. Compute $\lfloor n\sqrt n\rfloor=\lfloor\sqrt{n^3}\rfloor$ from the binary $n$. Cubing uses a constant number of multiplications of $O(\log n)$-bit numbers. The integer square root is found by binary search on its $O(\log n)$ bits: each probe squares a candidate and compares it with $n^3$.

3. Every arithmetic step handles numbers of $O(\log n)$ bits and a schoolbook method costs $O(\log^2 n)$ per operation, with $O(\log n)$ operations in all. This is $O(\log^3 n)=O(n\log n)$ steps.

4. The total is $O(n\log n)$, which is $O(t(n))$ since $t(n)\ge n\log n$ for $n\ge4$. So $t$ is time constructible.

:::

::: {#exm-padding-threshold .example name="How long the padded diagonal input must be" level="medium"}

*Problem:* The space hierarchy theorem is applied with $f(n)=n^2$. A machine $M$ decides some language in space $g(n)=5n$ and has a tape alphabet that the simulating $D$ encodes with $c=4$ cells per cell of $M$. How long must the input $\langle M\rangle10^k$ be so that $D$ can finish simulating $M$ and flip its answer (@thm-space-hierarchy)?

*Solution:*

1. $D$ needs $c\,g(n)=20n$ cells to hold the simulated tape. Its own budget is $f(n)=n^2$.

2. The simulation fits iff $20n\le n^2$, that is $n\ge20$.

3. $D$ also needs the step bound $2^{f(n)}=2^{n^2}$ to exceed the running time of $M$. If $M$ has $q$ states and $s$ tape symbols, it has at most $q\cdot 5n\cdot s^{5n}$ configurations, and a halting run never repeats one. This is below $2^{n^2}$ once $n$ is somewhat larger (for $q=s=4$ already for $n\ge 14$), so the first condition is the binding one.

4. Hence it suffices that $|\langle M\rangle|+1+k\ge20$. If $\langle M\rangle$ has $12$ symbols, take $k\ge7$. On $w=\langle M\rangle10^7$ the machine $D$ completes the simulation and answers the opposite of $M$, so $M$ does not decide $L(D)$.

:::
