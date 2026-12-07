::: {.problem #prob-dewolfqc-9-q5 origin="external" source="dewolfqc-9-q5"}
Consider the simple case of the linear-combination-of-unitaries trick where $m=2$ and $M=V_0+V_1$. Describe the unitaries $V$ and $W$, and track how the initial state $|0\rangle |\psi\rangle $ changes through the 4-step algorithm in Section @sec-cs-quantum-algorithms-linear-combination-of-unitaries (you don't have enough information to fully describe the final state because you only know what $W$ does on basis state $|0\rangle $, but you should end with something of the form Eq. @prp-lcu-state).
:::

::: {.problem #prob-dewolfqc-9-q6 origin="external" source="dewolfqc-9-q6"}
(a) Write the gate $\displaystyle G=\frac{1}{\sqrt{2}}\left(
\begin{array}{rr}
1 & -i
i & -1
\end{array}
\right)$ as a linear combination of the Pauli matrices (see Appendix @def-pauli-phase-gates).

(b) Suppose you want to implement $G$ via LCU, using the linear combination of (a). What are $W|0\rangle $ and $V$?

(c) Consider the final state after the 4-step algorithm of Section @sec-cs-quantum-algorithms-linear-combination-of-unitaries. Calculate the part of that state that starts with $|0\rangle $ (without writing out that final state fully!)
:::

::: {.problem #prob-dewolfqc-9-q7 origin="external" source="dewolfqc-9-q7"}
Give a calculation to justify that the 4-step algorithm in Section @sec-cs-quantum-algorithms-linear-combination-of-unitaries indeed always produces a state of the form of Eq. (@prp-lcu-state).
:::

::: {.problem #prob-dewolfqc-9-q8 origin="external" source="dewolfqc-9-q8"}
Let $v\in[-1,1]^N$ be a vector with real entries, of dimension $N=2^n$, indexed by $i\in\{0,1\}^n$. Suppose we can query the entries of this vector by a unitary that maps
$$
                O_v:|i\rangle |0^p\rangle \mapsto|i\rangle |v_i\rangle,
$$
so where the binary representation of the $i$-th entry of $v$ is written into the second register. We assume this second register has $p$ qubits, and the numbers $v_i$ can all be written exactly with $p$ bits of precision (it doesn't matter how, but for concreteness say that the first bit indicates the sign of the number, followed by the $p-1$ most significant bits after the decimal dot).
Our goal is to prepare the $n$-qubit quantum state
$\displaystyle
                |\psi\rangle =\frac{1}{\lVert v\rVert}\sum_{i\in\{0,1\}^n}v_i|i\rangle .$

(a) Show how you can implement the following 3-register map (where the third register is one qubit) using one application of $O_v$ and one of $O_v^{-1}$, and some $v$-independent unitaries (you don't need to draw detailed circuits for these unitaries, nor worry about how to write those in terms of elementary gates).
$$
|i\rangle |0^p\rangle |0\rangle \mapsto
|i\rangle |0^p\rangle (v_i|0\rangle +\sqrt{1-v_i^2}|1\rangle ).
$$

(b) Suppose you apply the map of (a) to a uniform superposition over all $i\in\{0,1\}^n$. Write the resulting state, and calculate the probability that measuring the last qubit in the computational basis gives outcome 0.

(c) What is the resulting 3-register state if the previous measurement gave outcome 0?

(d) Assume you know $\lVert v\rVert$ exactly. Give an algorithm that prepares $|\psi\rangle $ exactly, using $\displaystyle O\left(\frac{\sqrt{N}}{\lVert v\rVert}\right)$ applications of $O_v$ and $O_v^{-1}$, and some $v$-independent unitaries.
:::

::: {.problem #prob-dewolfqc-9-q9 origin="external" source="dewolfqc-9-q9"}
This exercise explains *oblivious* amplitude amplification.

Let $M$ be an $n$-qubit unitary. We start from $|\Psi\rangle =|0^a\rangle |\psi\rangle $ for unknown $n$-qubit state $|\psi\rangle $. Our goal is to prepare the state $|\Phi\rangle =|0^a\rangle M|\psi\rangle $ (this $|\Phi\rangle $ is the analogue of the ``good state'' in amplitude amplification). Let $U$ be an $(a+n)$-qubit unitary, independent of $|\psi\rangle $, such that
$$
U|\Psi\rangle =\sin(\theta)|\Phi\rangle +\cos(\theta)|\Phi^\perp\rangle,
$$
where $\theta$ is some angle that's independent of $|\psi\rangle $, while $|\Phi^\perp\rangle $ is some normalized state that depends on $|\psi\rangle $ and has no support on basis states starting with $0^a$ (this $|\Phi^\perp\rangle $ is the analogue of the ``bad state'').
If $\theta$ is close to $\pi/2$, then we can just apply $U$ to our starting state $|\Psi\rangle $ and measure the first register; we'll see $0^a$ with probability $\sin(\theta)^2\approx 1$ and in that case end up with the desired state $|\Phi\rangle $. But suppose $\theta$ is quite small. Here we will see how we can amplify the angle $\theta$ to roughly $\pi/2$, without assuming a unitary to prepare $|\Psi\rangle $.

(a) Let $\cal S$ be the 2-dimensional space  spanned by $|\Phi\rangle $ and $|\Phi^\perp\rangle $.
 Let $R=(I-2|0^a\rangle\langle 0^a|)\otimes I$ be a unitary that puts a `$-$' in front of every basis state that starts with $0^a$.
    Show that $R$, restricted to $\cal S$, is a reflection through $|\Phi^\perp\rangle $.

(b) Define
$|\Psi^\perp\rangle =U^{-1}\left(\cos(\theta)|\Phi\rangle -\sin(\theta)|\Phi^\perp\rangle \right)$. Show $U|\Psi\rangle $ and $U|\Psi^\perp\rangle $ are orthogonal.
    One can also show with a bit more work (Berry et al., Lemma 3.7) the stronger statement that $|\Psi^\perp\rangle $ has no support on basis states starting with $0^a$. You may assume this fact without proof in the remainder of this exercise.

(c) Show that $-URU^{-1}$, restricted to $\cal S$, is a reflection through $U|\Psi\rangle $ (note the minus sign!)

(d) Show that 
    $(-URU^{-1} R)^k U|0^a\rangle |\psi\rangle =\sin((2k+1)\theta)|\Phi\rangle +\cos((2k+1)\theta)|\Phi^\perp\rangle $.

(e) How large should we take $k$ in order to end up with (approximately) the state $|\Phi\rangle $?

*NB: If you know $\theta$ exactly, then you can even exactly prepare $|\Phi\rangle $ (along the lines of Exercise @prob-dewolfqc-7-q5) but you don't need to show that.*
:::

::: {.problem #prob-dewolfqc-9-q10 origin="external" source="dewolfqc-9-q10"}
Let $\varepsilon\in(0,1/2]$. Show that you can choose a sufficiently large constant $c$ (independent of $t$ and $\varepsilon$) such that for all Hermitian $H$ with operator norm $\lVert H\rVert\leq 1$, we have
$$
\norm{e^{iHt}-\sum_{k=0}^{c(t+\log(1/\varepsilon))-1}\frac{(iHt)^k}{k!}}=\norm{\sum_{k=c(t+\log(1/\varepsilon))}^\infty \frac{(iHt)^k}{k!}}\leq\varepsilon.
$$
:::
