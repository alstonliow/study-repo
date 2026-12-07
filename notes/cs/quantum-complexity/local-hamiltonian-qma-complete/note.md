---
title: "Local Hamiltonian Is QMA-Complete"
sources: [dewolfqc-14]
requires: [cs/quantum-complexity/local-hamiltonian]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 14 (Local Hamiltonian is QMA-complete), in our own wording. Kitaev's construction; the soundness proof follows the source (three simplifying assumptions, the full version is an exercise). The result k=2 (Kempe–Kitaev–Regev) is cited. -->

This is the quantum analogue of the Cook–Levin theorem. Membership in $\mathbf{QMA}$ was shown in @prp-local-hamiltonian-in-qma; hardness turns the verifier circuit into a Hamiltonian whose lowest-energy states are "histories" of the computation.

::: {#def-kitaev-hamiltonian .definition name="Kitaev's circuit Hamiltonian"}

Let $L\in\mathbf{QMA}$ with verifier $C_n=U_T\cdots U_1$ ($T=\mathrm{poly}(n)$ elementary gates), acting on $s$ workspace qubits (starting in $|0\rangle$) and a $w(n)$-qubit witness register, with the classical input $x$ fixed and omitted. Assume the error probability is at most $1/(4T)$ and that $T+1$ is a power of $2$. Add a clock register $C$ of $\log(T+1)$ qubits and define

$$
\begin{aligned}
H_{\mathrm{init}}&=\sum_{i=1}^s|1\rangle\langle1|_i\otimes|0\rangle\langle0|_C,\\
H_t&=\tfrac12\bigl(I\otimes(|t-1\rangle\langle t-1|_C+|t\rangle\langle t|_C)-U_t\otimes|t\rangle\langle t-1|_C-U_t^*\otimes|t-1\rangle\langle t|_C\bigr),\quad t\in[T],\\
H_{\mathrm{final}}&=|0\rangle\langle0|_1\otimes|T\rangle\langle T|_C,\qquad H=H_{\mathrm{init}}+\sum_{t=1}^TH_t+H_{\mathrm{final}} .
\end{aligned}
$$

:::

::: {#fig-local-hamiltonian-qma-complete-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \t/\x in {0/0,1/2.6,2/5.2,3/7.8} { \node[box] (s\t) at (\x,0) {$|\psi_{\t}\rangle|\t\rangle$}; }
\foreach \a/\b/\l in {0/1/U_1,1/2/U_2,2/3/U_T} { \draw[->] (s\a) -- node[lab, above] {$\l$} (s\b); }
\node[lab, note] at (0,-1) {$H_{\mathrm{init}}$}; \node[lab, note] at (7.8,-1) {$H_{\mathrm{final}}$}; \node[lab, note] at (3.9,-1) {$H_t$ checks each step};
\node[lab] at (3.9,1.1) {history state $=\frac1{\sqrt{T+1}}\sum_t|\psi_t\rangle|t\rangle$};
\end{tikzpicture}
\end{center}
```

The history state follows the computation $|\psi_0\rangle\to|\psi_T\rangle$ with a clock register; the three kinds of terms penalise a wrong start, a wrong step and a rejecting end.

:::

$H_{\mathrm{init}}$ penalises a non-zero workspace at clock $0$, $H_t$ penalises a wrong application of $U_t$, and $H_{\mathrm{final}}$ penalises output $0$. There are $m=s+T+1$ terms, each satisfying $0\preceq H_j\preceq I$, and the locality is $\lceil\log(T+1)\rceil+2=O(\log n)$.

::: {#thm-local-hamiltonian-qma-complete .theorem name="Kitaev"}

For $b-a\ge1/\mathrm{poly}(n)$ the $O(\log n)$-local Hamiltonian problem is $\mathbf{QMA}$-complete. With $a=\frac1{4T(T+1)}$ and $b=2a$: if $x\in L_1$ then $\lambda_{\min}(H)\le a$, and if $x\in L_0$ then $\lambda_{\min}(H)\ge b$ (under the three simplifying assumptions below).

:::

::: {.proof}

*Completeness.* 1. Let $|\psi\rangle$ be a witness accepted with probability at least $1-1/(4T)$, $|\psi_0\rangle=|0^s\rangle|\psi\rangle$ and $|\psi_t\rangle=U_t|\psi_{t-1}\rangle$. The *history state* is $|\psi'\rangle=\frac1{\sqrt{T+1}}\sum_{t=0}^T|\psi_t\rangle|t\rangle$, the quantum analogue of a satisfying assignment.

2. $H_{\mathrm{init}}$ and every $H_t$ give it penalty $0$, so
$$
\lambda_{\min}\le\langle\psi'|H|\psi'\rangle=\frac1{T+1}\langle\psi_T|(|0\rangle\langle0|_1\otimes I)|\psi_T\rangle\le\frac1{4T(T+1)}=a .
$$

*Soundness.* 3. Let $x\in L_0$ and write an arbitrary state as $|\psi'\rangle=\sum_{t=0}^T\alpha_t|\phi_t\rangle|t\rangle$ with $\alpha_t\ge0$ and normalised $|\phi_t\rangle$. Then
$$
\langle\psi'|H_t|\psi'\rangle=\tfrac12\bigl(\alpha_{t-1}^2+\alpha_t^2-2\alpha_{t-1}\alpha_t\,\mathrm{Re}\langle\phi_t|U_t|\phi_{t-1}\rangle\bigr)=\tfrac12\lVert\alpha_t|\phi_t\rangle-\alpha_{t-1}U_t|\phi_{t-1}\rangle\rVert^2,
$$
the penalty for deviating from a correct application of $U_t$.

4. Assume, for ease of presentation: (i) all $\alpha_t=1/\sqrt{T+1}$ (unequal $\alpha$ only increase the penalty); (ii) $|\phi_0\rangle=|0^s\rangle|\psi\rangle$ (otherwise $H_{\mathrm{init}}$ penalises); (iii) $|\phi_T\rangle$ is accepted with probability close to $1$ (otherwise $H_{\mathrm{final}}$ penalises). They are removed in @prob-dewolfqc-14-q5, at the cost of a worse gap.

5. By (ii) and $x\in L_0$, $C_n|\phi_0\rangle$ is accepted with probability close to $0$, while by (iii) $|\phi_T\rangle$ is accepted with probability close to $1$; so these states are nearly orthogonal and $\lVert|\phi_T\rangle-C_n|\phi_0\rangle\rVert\ge1$.

6. Telescoping, the triangle inequality and unitary invariance of the norm give
$$
1\le\Bigl\lVert\sum_{t=1}^TU_T\cdots U_{t+1}\bigl(|\phi_t\rangle-U_t|\phi_{t-1}\rangle\bigr)\Bigr\rVert\le\sum_{t=1}^T\lVert|\phi_t\rangle-U_t|\phi_{t-1}\rangle\rVert .
$$

7. With step 3 and Cauchy–Schwarz,
$$
\langle\psi'|H|\psi'\rangle\ge\sum_{t=1}^T\langle\psi'|H_t|\psi'\rangle=\frac1{2(T+1)}\sum_t\lVert|\phi_t\rangle-U_t|\phi_{t-1}\rangle\rVert^2\ge\frac1{2T(T+1)}\Bigl(\sum_t\lVert\cdots\rVert\Bigr)^2\ge\frac1{2T(T+1)}=b .
$$

8. Hence $\lambda_{\min}\ge b$ for $x\in L_0$, and $b-a=a=1/(4T(T+1))\ge1/\mathrm{poly}(n)$. $\square$

:::

The construction is due to Kitaev, inspired by an earlier clock construction of Feynman. The locality can be reduced from $O(\log n)$ to $5$ with a *unary* clock of $T$ qubits, in which $t$ is represented by $1^t0^{T-t}$. Writing $C_t$ for the $t$-th clock qubit, the terms become

$$
\begin{aligned}
H_{\mathrm{init}}&=\sum_{i=1}^s|1\rangle\langle1|_i\otimes|0\rangle\langle0|_{C_1},\qquad H_{\mathrm{final}}=|0\rangle\langle0|_1\otimes|1\rangle\langle1|_{C_T},\\
H_t&=\tfrac12\bigl(I\otimes|100\rangle\langle100|_{C_{t-1}C_tC_{t+1}}+I\otimes|110\rangle\langle110|_{C_{t-1}C_tC_{t+1}}-U_t\otimes|110\rangle\langle100|-U_t^*\otimes|100\rangle\langle110|\bigr),
\end{aligned}
$$

(with slightly different forms for $H_1$ and $H_T$ at the ends), plus $H_{\mathrm{clock}}=\sum_{t=1}^{T-1}|01\rangle\langle01|_{C_tC_{t+1}}$ to penalise clock states that are not of the form $1^t0^{T-t}$. Each term touches at most $5$ qubits (one or two for the gate, three for the clock), so the $k$-local Hamiltonian problem is $\mathbf{QMA}$-complete for $k\ge5$. Kempe, Kitaev and Regev showed completeness already for $k=2$ (cited), in contrast with $2$-SAT, which is in $\mathbf P$.

All of this assumes a polynomially small gap $b-a$. With gap $\Omega(m)$ the problem is $\mathbf{NP}$-hard for $k\ge2$ (@prp-local-hamiltonian-np-hard), but whether it is $\mathbf{QMA}$-hard is the long-standing open *quantum PCP conjecture*.
