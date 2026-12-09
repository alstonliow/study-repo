---
title: "Circuit Complexity"
sources: [sipser3e-9]
requires: [cs/time-complexity/cook-levin]
status: draft
---

<!-- Added 2026-12-09 from Sipser 3e §9.3, in our own wording; proofs written out in steps. -->

Boolean circuits are the mathematical form of digital hardware, and they give a way to compare Turing machines with a model whose size can be counted gate by gate. They also give a second proof that SAT and 3SAT are NP-complete.

::: {#def-boolean-circuit .definition name="Boolean circuit"}

A *Boolean circuit* is an acyclic network of *input* nodes $x_1,\dots,x_n$ and *gates* labelled $\wedge$, $\vee$ or $\neg$, joined by wires that carry values in $\{0,1\}$. One gate is the *output gate*. Values are propagated from the inputs along the wires, so a circuit $C$ with $n$ inputs computes a function

$$
f_C:\{0,1\}^n\to\{0,1\},\qquad f_C(a_1,\dots,a_n)=\text{the value at the output gate when } x_i=a_i .
$$

The *size* of $C$ is its number of gates and its *depth* is the number of wires on a longest path from an input to the output gate.

:::

The parity function is wired up with $O(n)$ gates in @exm-parity-circuit.

::: {#def-circuit-family .definition name="Circuit family, circuit complexity"}

A circuit has a fixed number of inputs, so a language $A\subseteq\{0,1\}^*$ is tested by a *circuit family* $(C_0,C_1,C_2,\dots)$ in which $C_n$ has $n$ inputs and

$$
w\in A\iff C_{|w|}(w)=1 .
$$

Its *size complexity* is $n\mapsto\text{size of }C_n$, and its *depth complexity* is $n\mapsto\text{depth of }C_n$. The *circuit complexity* of $A$ is the size complexity of a family for $A$ whose members are each as small as possible; the *circuit depth complexity* is defined in the same way with depth.

:::

Nothing is required of how the circuits $C_n$ are found; a requirement of this kind, uniformity, is added in @sec-cs-advanced-complexity-parallel-computation. Small time implies small circuits:

::: {#thm-time-in-size .theorem name="Time versus circuit size"}

Let $t(n)\ge n$. If $A\in\mathrm{TIME}(t(n))$ (@def-time-class), then $A$ has circuit complexity $O(t(n)^2)$.

:::

::: {.proof}

1. Let $M$ decide $A$ in time $t(n)$, with inputs encoded over $\{0,1\}$; we ignore the constant in $O(t(n))$. Modify $M$ so that, when it accepts, it first moves its head to the leftmost cell, and so that once it has halted it repeats its configuration at every later step.

2. Fix $n$. The *tableau* of $M$ on an input $w$ of length $n$ is a $t(n)\times t(n)$ table whose $i$-th row is the configuration after $i-1$ steps. Each entry lies in $\Gamma\cup(Q\times\Gamma)$: a tape symbol, or a tape symbol marked with the state when the head is on that cell. Let $k=|\Gamma\cup(Q\times\Gamma)|$. By step 1, $M$ accepts $w$ iff the bottom-left entry is $(q_{\mathrm{accept}},\text{the first symbol})$.

3. The circuit $C_n$ has, for every cell $[i,j]$ and every $s\in\Gamma\cup(Q\times\Gamma)$, a gate $g[i,j,s]$ whose value is $1$ iff cell $[i,j]$ contains $s$. That is $k\,t(n)^2=O(t(n)^2)$ gates of this kind.

4. *Wiring a cell.* The entry at $[i,j]$ depends only on the three entries $[i-1,j-1]$, $[i-1,j]$, $[i-1,j+1]$ above it, as given by the transition function $\delta$ of $M$. Let $(a_1,b_1,c_1),\dots,(a_l,b_l,c_l)$ be the triples that make $\delta$ put $s$ into the middle. Then

$$
g[i,j,s]=\bigvee_{r=1}^{l}\Big(g[i-1,j-1,a_r]\wedge g[i-1,j,b_r]\wedge g[i-1,j+1,c_r]\Big).
$$

This takes a constant number of gates, because $\delta$ is fixed. A cell on the left or right border has only two entries above it, and the formula is adapted accordingly.

5. *First row.* Row $1$ is the start configuration. Its gate for $(q_0,w_1)$ is the input $x_1$ itself if $w_1$ is a $1$ and $\neg x_1$ if it is a $0$; the gates of the other input cells are $x_j$ or $\neg x_j$ in the same way; the cells beyond position $n$ are the constants "blank" (an always-$1$ gate for the blank symbol, always-$0$ for the rest).

6. The output gate is $g[t(n),1,(q_{\mathrm{accept}},\sigma)]$ for the symbol $\sigma$ left on the first cell, ORed over the symbols $\sigma$. Then $C_n(w)=1$ iff $M$ accepts $w$, and $C_n$ has $O(t(n)^2)$ gates.

:::

::: {#fig-circuit-complexity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.8cm, y=0.8cm]
\foreach \j in {1,...,5} {\draw[cell frame] (\j,0) rectangle (\j+1,1); \draw[cell frame] (\j,1.2) rectangle (\j+1,2.2);}
\draw[hl cell] (3,1.2) rectangle (4,2.2);
\foreach \j in {2,3,4} \draw[hl cell] (\j,0) rectangle (\j+1,1);
\foreach \j in {2,3,4} \draw[trans] (\j+0.5,1) -- (3.5,1.2);
\node[lab, note, anchor=east] at (1,0.5) {row $i-1$};
\node[lab, note, anchor=east] at (1,1.7) {row $i$};
\node[lab, note] at (3.5,2.6) {cell $[i,j]$ is computed by $\wedge,\vee$ gates from three cells above};
\end{tikzpicture}
\end{center}
```

One layer of the circuit $C_n$ of @thm-time-in-size. Each cell of a row is wired to the three cells of the previous row that can influence it.

:::

The size bound is what makes the plan "show that some language in NP needs more than polynomial circuit size" a route to $\mathrm P\ne\mathrm{NP}$; no such language is known.

## Satisfiability of circuits

::: {#def-circuit-sat .definition name="CIRCUIT-SAT"}

A circuit is *satisfiable* if some assignment to its inputs makes the output $1$.

$$
\mathit{CIRCUIT\text{-}SAT}=\{\langle C\rangle: C \text{ is a satisfiable Boolean circuit}\}.
$$

:::

::: {#thm-circuit-sat-np-complete .theorem name="CIRCUIT-SAT is NP-complete"}

$\mathit{CIRCUIT\text{-}SAT}$ is NP-complete (@def-polynomial-reduction).

:::

::: {.proof}

1. It is in NP: the certificate is a satisfying input, checked by evaluating $C$.

2. Let $A\in\mathrm{NP}$ with a polynomial-time verifier $V$ running in time $n^k$ on inputs $\langle x,c\rangle$, where $c$ is the certificate. Given $w$, build the circuit of @thm-time-in-size for $V$ on inputs of the length $|\langle w,c\rangle|$. It has size $O(n^{2k})$.

3. Hardwire the $x$-part of the inputs to the symbols of $w$. The inputs that remain are those for $c$; call the resulting circuit $C_w$. Its construction is regular and takes time polynomial in $n$, so $w\mapsto\langle C_w\rangle$ is a polynomial-time map.

4. $w\in A$ iff some certificate $c$ makes $V$ accept $\langle w,c\rangle$ iff $C_w$ is satisfiable. So $A\le_{\mathrm p}\mathit{CIRCUIT\text{-}SAT}$.

:::

::: {#thm-3sat-via-circuits .theorem name="3SAT is NP-complete, via circuits"}

$\mathit{CIRCUIT\text{-}SAT}\le_{\mathrm p}\mathit{3SAT}$. Hence @thm-circuit-sat-np-complete gives a second proof of @thm-3sat-np-complete, without tableau windows.

:::

::: {.proof}

1. Let $C$ have inputs $x_1,\dots,x_l$ and gates $g_1,\dots,g_m$, with $g_m$ the output gate. The formula $\varphi$ has one variable per input and per gate, named $w_1,\dots,w_{l+m}$, standing for the value on the corresponding wire. A satisfying assignment of $\varphi$ will "guess" the whole computation of $C$.

2. For each gate, add clauses saying that its variable equals the gate function of its inputs. A $\neg$ gate with input $w_i$ and output $w_j$ gives

$$
(w_i\to\neg w_j)\wedge(\neg w_i\to w_j)\ \equiv\ (\neg w_i\vee\neg w_j)\wedge(w_i\vee w_j).
$$

3. An $\wedge$ gate with inputs $w_i,w_j$ and output $w_k$ says that $w_k$ is $1$ when both inputs are $1$ and $0$ when either is $0$:

$$
(w_i\wedge w_j\to w_k)\wedge(\neg w_i\to\neg w_k)\wedge(\neg w_j\to\neg w_k),
$$

that is, the clauses $(\neg w_i\vee\neg w_j\vee w_k)$, $(w_i\vee\neg w_k)$, $(w_j\vee\neg w_k)$. An $\vee$ gate is dual: $(w_i\vee w_j\vee\neg w_k)$, $(\neg w_i\vee w_k)$, $(\neg w_j\vee w_k)$. Each set is satisfied exactly by the assignments in which $w_k$ is the correct output.

4. Add the clause $(w_{l+m})$, forcing the output gate to be $1$. Clauses with fewer than three literals are padded by repeating a literal, for example $(w_{l+m}\vee w_{l+m}\vee w_{l+m})$, so $\varphi$ is in 3-CNF (@def-3sat).

5. If $C(a)=1$, give each gate variable the value that gate takes on $a$; all clauses hold. Conversely, a satisfying assignment of $\varphi$ gives every gate its correct value from its inputs (step 3), so it describes the computation of $C$ on its input part, and the output clause says that this computation ends with $1$.

6. $\varphi$ has $O(l+m)$ variables and clauses and is written down in one pass, so the map is polynomial-time computable.

:::

A circuit built from a small tree and the formula it yields are written out in @exm-circuit-to-formula.
