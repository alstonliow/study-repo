::: {.problem #prob-cs255hw-2-q4 origin="external" source="cs255hw-2-q4"}
(PRFs) Let $F$ be a secure PRF defined over $(\mathcal K,\mathcal X,\mathcal Y)$, where $\mathcal K=\mathcal X=\mathcal Y=\{0,1\}^n$.

a. Show that $F_1\bigl((k_1,k_2),(x_1,x_2)\bigr):=F(k_1,x_1)\oplus F(k_2,x_2)$ is not a secure PRF. That is, construct a PRF adversary $A_1$ that has non-negligible advantage in distinguishing $F_1(k,\cdot)$ from a random function in $\mathrm{Funs}[\mathcal X^2,\mathcal Y]$. Hint: your attacker will query $F_1$ at four points.

b. Show that $F_2(k,x):=F(k,x)\,\|\,F(k,F(k,x))$ is not a secure PRF. Here $\|$ means the concatenation of the two outputs. Hint: your adversary $A_2$ will query $F_2$ at two inputs, where the second query depends on the answer to the first query.

c. Prove that $F_3(k,x):=F(k,x)\oplus x$ is a secure PRF. Do so by proving the contrapositive: show that if an adversary $A_3$ can distinguish $F_3(k,\cdot)$ from a random function then there is adversary $B$ (that is a wrapper around $A_3$) that can distinguish $F$ from a random function. This $B$ will play the role of PRF challenger to $A_3$, and attack $F$.
:::

::: {.problem #prob-cs255hw-2-q5 origin="external" source="cs255hw-2-q5"}
(Broken Even-Mansour ciphers) Let $\pi:\mathcal X\to\mathcal X$ be a fixed public one-to-one function, where $\mathcal X:=\{0,1\}^n$, and where $\pi$ and $\pi^{-1}$ are efficiently computable. The Even-Mansour pseudorandom permutation $(E,D)$ derived from $\pi$, is defined as
$$E\bigl((k_0,k_1),x\bigr):=\pi(x\oplus k_0)\oplus k_1\quad\text{and}\quad D\bigl((k_0,k_1),c\bigr):=\pi^{-1}(c\oplus k_1)\oplus k_0.$$
This permutation corresponds to one round of AES, and can be shown to be a secure PRP when $\pi$ is chosen at random from $\mathrm{Perms}[\mathcal X]$, and when $|\mathcal X|$ is sufficiently large. Let's look at some broken variants of Even-Mansour.

a. Show that $E_1(k_1,x):=\pi(x)\oplus k_1$ is not a secure PRP.

b. Show that $E_2(k_0,x):=\pi(x\oplus k_0)$ is not a secure PRP.
:::
