::: {.problem #prob-dewolfqc-14-q6 origin="external" source="dewolfqc-14-q6"}
Consider a promise problem $L=(L_1,L_0,L_*)\in\mathbf{QMA}$ and a protocol as in Definition @def-qma with witness states of $w(n)$ qubits.

(a) Show that there is a $\mathbf{QMA}$ protocol for $L$ with witness states of $w(n)$ qubits and error probability $\leq \frac{1}{3}2^{-w(n)}$.

(b) Suppose we now replace the $w(n)$ qubits of the protocol of (a) with a uniformly random $w(n)$-bit basis state. Show that if $x\in L_1$, then the acceptance probability (i.e., the probability of output 1) is $\geq \frac{2}{3}2^{-w(n)}$, while if $x\in L_0$ then it is $\leq \frac{1}{3}2^{-w(n)}$.

(c) Use (b) to show that the class $\mathbf{QMA}$ with witness states restricted to $w(n)=O(\log n)$ qubits equals the class $\mathbf{BQP}$.
:::

::: {.problem #prob-dewolfqc-14-q7 origin="external" source="dewolfqc-14-q7"}
Let $\mathbf{PP}$ be the class of promise problems $L=(L_1,L_0,L_*)$ that can be decided by a polynomial-time classical algorithm with success probability $>1/2$ (meaning that for inputs $x\in L_1$ the algorithm accepts with probability $>1/2$, and for $x\in L_0$ it accepts with probability $<1/2$).
Show that $\mathbf{QMA}\subseteq\mathbf{PP}$.
:::
