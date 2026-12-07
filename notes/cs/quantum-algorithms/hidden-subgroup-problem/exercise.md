::: {.problem #prob-dewolfqc-6-q1 origin="external" source="dewolfqc-6-q1"}
Show that the Deutsch-Jozsa problem for $n=1$ (i.e., where $f:\{0,1\}\to\{0,1\}$) is an instance of the HSP.
Explicitly say what $G$, $f$, $H$, and $H^\perp$ are, and how sampling from $H^\perp$ allows you to solve the problem.
:::

::: {.problem #prob-dewolfqc-6-q2 origin="external" source="dewolfqc-6-q2"}
Show that for the HSP corresponding to discrete log, we indeed have  $H^\perp=\{\chi_{(c,-ac)}\mid c\in\mathbb{Z}_N\}$ as claimed near the end of @sec-cs-quantum-algorithms-hidden-subgroup-problem.
:::

::: {.problem #prob-dewolfqc-6-q3 origin="external" source="dewolfqc-6-q3"}
This exercise explains Diffie-Hellman key exchange, which is secure under the assumption that the adversary cannot efficiently compute discrete logarithms.  
Alice and Bob choose a public key consisting of a large prime $p$ (say, of 1000 or 2000 bits) and generator $\gamma$ of the group $\mathbb{Z}_p^*$, which has size $\phi(p)=p-1$. To agree on a shared secret key $K$, Alice chooses a uniformly random $a\in\{0,\ldots,p-2\}$ and sends Bob the group element $A=\gamma^a$; Bob chooses a uniformly random $b\in\{0,\ldots,p-2\}$ and sends Alice $B=\gamma^b$. Alice and Bob use $K=\gamma^{ab}$ as their secret key, which they can use for instance to encrypt messages using a one-time pad. 

(a) Show that both Alice and Bob can efficiently compute $K$ given the communication.

(b) Show that an adversary who can efficiently compute discrete logarithms, can compute $K$ from the public key and the communication tapped from the channel (i.e., $A$, $B$, $p$ and $\gamma$, but not $a$ and $b$).
:::

::: {.problem #prob-dewolfqc-6-q4 origin="external" source="dewolfqc-6-q4"}
Suppose we are given an unknown state $|\psi_i\rangle$ from a known set of $K$ states $\{|\psi_j\rangle\mid j\in[K]\}$.

(a) Suppose the states are pairwise orthogonal: $\langle \psi_j|\psi_k\rangle=\delta_{jk}$. 
Give a projective measurement that determines $i$ with probability 1.

(b) Suppose the states are pairwise *almost* orthogonal: $|\langle \psi_j|\psi_k\rangle|\leq 1/100K^2$ for all distinct $j,k\in[K]$. 
Define $E_i=\frac{2}{3}|\psi_i\rangle\langle \psi_i|$. Show that $I-\sum_{i=1}^K E_i$ is positive semidefinite.

(c) Under the same assumption as (b), 
give a POVM that determines $i$ with success probability at least 2/3.
:::

::: {.problem #prob-dewolfqc-6-q5 origin="external" source="dewolfqc-6-q5"}
Suppose we have an efficient algorithm to produce, from a given undirected $n$-vertex graph $\cal G$, the following $n^2$-qubit state:
$$
a_{\cal G}\sum_{\pi\in S_n}|\pi({\cal G})\rangle,
$$
where the basis states correspond to $n\times n$ adjacency matrices.
Here $a_{\cal G}$ is a scalar that makes the norm equal to 1.
Use this procedure to efficiently decide (with high success probability) whether two given graphs ${\cal G}_1$ and ${\cal G}_2$ are isomorphic or not.
:::
