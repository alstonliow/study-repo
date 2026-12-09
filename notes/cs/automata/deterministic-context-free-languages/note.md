---
title: "Deterministic Context-Free Languages"
sources: [sipser3e-2]
requires: [cs/automata/non-context-free-languages]
status: draft
---


<!-- Added 2026-12-09 from Sipser 3e §2.4, in our own wording; proofs written out in steps. -->

Nondeterministic PDAs are strictly stronger than deterministic ones, and the deterministic languages are the ones that parsers for programming languages can handle, because parsing them is easier than parsing a general CFL.

## Deterministic pushdown automata

::: {#def-dpda .definition name="Deterministic pushdown automaton"}

A *deterministic pushdown automaton* (DPDA) is a 6-tuple $P=(Q,\Sigma,\Gamma,\delta,q_0,F)$ as in @def-pda, but with

$$
\delta:Q\times\Sigma_\varepsilon\times\Gamma_\varepsilon\to(Q\times\Gamma_\varepsilon)\cup\{\varnothing\},
$$

such that for every $q\in Q$, $a\in\Sigma$, $x\in\Gamma$ exactly one of $\delta(q,a,x),\ \delta(q,a,\varepsilon),\ \delta(q,\varepsilon,x),\ \delta(q,\varepsilon,\varepsilon)$ is not $\varnothing$. A DPDA accepts $w$ if it is in a state of $F$ after reading the last symbol of $w$. A language is a *deterministic context-free language* (DCFL) if some DPDA recognizes it.

:::

The condition says that in every situation at most one move applies: if an $\varepsilon$-move is possible, no move that reads a symbol (or pops a symbol) is allowed in the same situation. A DPDA can still get stuck, by popping an empty stack, or loop forever on $\varepsilon$-input moves, and then it rejects without reading the rest of the input. Every DFA language is a DCFL, and $\{0^k1^k\}$ is one (@exm-dpda-0n1n).

::: {#lem-dpda-reads-all .lemma name="DPDAs that read all the input"}

Every DPDA has an equivalent DPDA that always reads its whole input.

:::

::: {.proof}

1. *Hanging.* Put a new bottom symbol $\$$ on the stack at the start. If $\$$ is ever popped before the input ends, the new machine moves to a state that reads and rejects the rest of the input (or, if the old machine was in an accept state, remembers that and rejects only if more input follows).

2. *Looping.* A pair (state $q$, top symbol $x$) is a *looping situation* if, started there, the machine never reads a symbol and never pops below $x$. This is decidable by tracking the finitely many (state, top) pairs reachable by $\varepsilon$-moves. Replace the move in a looping situation by a jump to a reject state that scans the input, or to an accept state if an accept state is entered along the loop.

3. Finally, make each state $q$ have a twin $q_a$ so that, once an accept state is entered, the machine stays in accept states until it reads the next symbol. Acceptance then depends only on the state after the last symbol.

:::

## Complement and endmarkers

::: {#thm-dcfl-complement .theorem name="DCFLs are closed under complement"}

If $A$ is a DCFL over $\Sigma$, then $\overline A=\Sigma^*\setminus A$ is a DCFL.

:::

::: {.proof}

1. For a DFA one swaps accept and non-accept states. For a DPDA this fails because after reading a symbol the machine may pass through both accepting and non-accepting states while making $\varepsilon$-moves, so $w$ could be accepted both before and after the swap.

2. By @lem-dpda-reads-all assume the DPDA $P$ reads all its input and, once in an accept state, stays accepting until the next symbol is read.

3. Make acceptance happen only in *reading states*, those whose next move reads a symbol without popping. A move $\delta(q,a,x)=(r,y)$ that reads and pops is split into a pop $\delta(q,\varepsilon,x)=(q_x,\varepsilon)$ followed by a read $\delta(q_x,a,\varepsilon)=(r,y)$, and $q_x$ is a reading state, accepting iff $q$ is. Remove acceptance from all other states.

4. Now on each input symbol the machine is in exactly one reading state when it is about to read it, and the state after the last symbol decides the answer. Swapping accepting and non-accepting reading states gives a DPDA for $\overline A$.

:::

::: {#cor-dcfl-proper-subclass .corollary name="Some CFL is not a DCFL"}

The language $A=\{a^ib^jc^k: i\ne j\text{ or }j\ne k\}$ is context-free but is not a DCFL. Hence the DCFLs form a proper subclass of the CFLs.

:::

::: {.proof}

1. $A$ is the union of $\{a^ib^jc^k:i\ne j\}$ and $\{a^ib^jc^k:j\ne k\}$, each of which is context-free (a PDA checks that two blocks have different lengths, or the union of the cases $i<j$, $i>j$), so $A$ is context-free by @prp-cfl-closure.

2. Suppose $A$ were a DCFL. By @thm-dcfl-complement, $\overline A$ would be a DCFL, hence context-free.

3. Then $\overline A\cap a^*b^*c^*=\{a^kb^kc^k:k\ge0\}$ would be context-free, by closure under intersection with a regular language (@prp-cfl-closure). This contradicts @exm-anbncn-not-cf.

:::

Another witness is $\{ww^{\mathcal R}\}$ from @exm-pda-palindromes. Because a DCFL has a context-free complement, DCFLs are closed under neither union, intersection, star nor reversal either, but they are closed under intersection with regular languages.

An *endmarker* is a new symbol $\dashv$ appended to the input. For a language $A$ write $A\dashv=\{w\dashv:w\in A\}$.

::: {#thm-dcfl-endmarker .theorem name="Endmarkers do not change DCFLs"}

$A$ is a DCFL if and only if $A\dashv$ is a DCFL.

:::

::: {.proof}

1. ($\Rightarrow$) A DPDA $P'$ for $A\dashv$ simulates the DPDA $P$ for $A$, and on reading $\dashv$ it accepts if $P$ was in an accept state, reading nothing further.

2. ($\Leftarrow$) Let $P$ recognize $A\dashv$. $P'$ must decide, before each symbol, whether $P$ would accept if the next symbol were $\dashv$, without being able to inspect the whole stack of $P$ (which $P$ may modify after $\dashv$).

3. So $P'$ simulates $P$ but keeps, above each pushed stack symbol, a set $R\subseteq Q$ of states from which $P$ accepts with no further input, given the stack below. The set pushed with a new symbol $x$ is computed from the set $R$ below it by a lookup on $\delta$ for $\varepsilon$-moves that pop $x$.

4. When $P$ reads a symbol and enters state $r$, $P'$ checks whether $r$ lies in the top set and, if so, enters an accept state.

:::

## Deterministic grammars

Derivations run from the start variable down to a string; a *reduction* goes the other way, replacing the right side of a rule by its left side. A *leftmost reduction* reduces the leftmost possible reducing string each time, i.e. it is a rightmost derivation read backwards. Take such a reduction of a string $w\in L(G)$ and a step $xhy\to xTy$ using rule $T\to h$ (with $y$ always terminals). The occurrence $h$ with its rule is a *handle*, and $xhy$ is a *valid string*. A handle is *forced* if it is the unique handle of every valid string $xh\hat y$, $\hat y\in\Sigma^*$.

::: {#def-dcfg .definition name="Deterministic context-free grammar"}

A CFG is a *deterministic context-free grammar* (DCFG) if every valid string has a forced handle, that is, the handle is already determined by the prefix up to and including it, without looking at the rest.

:::

This excludes $R\to S\mid T$, $S\to aSb\mid ab$, $T\to aTbb\mid abb$, which generates $\{a^mb^m\}\cup\{a^mb^{2m}\}$: the handle of $a^3b^3$ is $ab$ and of $a^3b^6$ is $abb$, but the common prefix $a^3b^2$ cannot tell them apart. The variant with $R\to1S\mid2T$ is deterministic. The two cases are in @exm-handles-dcfg.

To test a grammar, build the NFA $K$ whose states are the *dotted rules* $B\to u\mathbin{.}v$ (one per position in each right side), with shift moves $B\to u\mathbin{.}av\xrightarrow{a}B\to ua\mathbin{.}v$ for terminal or variable $a$, and $\varepsilon$-moves $B\to u\mathbin{.}Cv\to C\to\mathbin{.}r$, started at the rules of the start variable. Let $D_K$ be its subset-construction DFA.

::: {#thm-dk-test .theorem name="The DK-test"}

$K$ can enter $T\to h\mathbin{.}$ on input $z$ iff $z=xh$ and $h$ is a handle with rule $T\to h$ of some valid string $xhy$. Consequently $G$ is a DCFG if and only if every accept state of $D_K$ (a state containing a completed rule) contains

$$
\text{(1) exactly one completed rule, and (2) no dotted rule } B\to u\mathbin{.}av \text{ with } a\in\Sigma.
$$

:::

::: {.proof}

1. A path of $K$ is runs of shift moves separated by $\varepsilon$-moves. Reading it, the rules $S_i\to u_iS_{i+1}v_i$ chosen at the $\varepsilon$-moves compose to a derivation $S_1\Rightarrow^*u_1\cdots u_l\,T\,v_l\cdots v_1$, which is the path from the root to $T$ in the parse tree. Substituting $T\to uv$ and expanding the variables in $v_l\cdots v_1$ gives the valid string $xuvy$ with $z=xu$, and $uv$ is its handle. Conversely, the parse tree of such a string supplies the rules $S_i\to u_iS_{i+1}v_i$ and hence a path to $T\to u\mathbin{.}v$; variables to the left of the path must be unexpanded, otherwise $uv$ would not be leftmost.

2. If a state of $D_K$ has two completed rules, $z$ ends a handle of two valid strings with different reducing rules, so some handle is not forced. If it has a completed rule and $B\to u\mathbin{.}av$ with $a$ terminal, then one valid extension of $z$ has the completed rule as handle, and another, obtained by continuing with $a$ and reducing the variable structure after it, has a different handle at the same place. (The construction of the second extension is the delicate part and is omitted here.) Either way $G$ is not deterministic.

3. Conversely, if some handle $h$ of $xhy$ is not forced, $D_K$ reads $xh$ into an accept state; the handle of another valid $xh\hat y$ then differs, so that state has a second completed rule or lets $D_K$ continue by terminals to another accept state, which means a dotted rule with a terminal after the dot.

:::

A grammar is *LR($k$)* if the handle of every valid string is forced by lookahead $k$, i.e. determined by the prefix up to the handle and the next $k$ symbols. So DCFG means LR(0). The test with lookahead 1 adds to every dotted rule the next terminal that can follow the rule; a completed rule is then compatible with a dotted rule $B\to u\mathbin{.}av$ only if the lookahead of the first is $a$, so the grammar is LR(1) when no completed rule is consistent with another completed rule or a terminal-shift in the same state. The grammar $S\to Ea$, $E\to E+T\mid T$, $T\to T\times a\mid a$ fails the DK-test (the state with $E\to T\mathbin{.}$ and $T\to T\mathbin{.}\times a$) but is LR(1): on lookahead $+$ or $a$ the machine reduces, on $\times$ it shifts.

::: {#thm-dpda-dcfg .theorem name="DPDAs and deterministic grammars"}

An endmarked language is generated by a DCFG if and only if it is a DCFL, and also if and only if it is generated by an LR(1) grammar.

:::

The grammar-to-DPDA direction uses $D_K$ as the control: the DPDA pushes the symbols it reads together with $D_K$'s states, and when $D_K$ reaches an accept state it pops the handle and pushes the left side of the reducing rule. The DPDA-to-grammar direction modifies the PDA-to-CFG construction of @thm-pda-cfg-equivalence after emptying the stack on acceptance. Without endmarkers DCFGs generate only the prefix-free DCFLs, which is why endmarked languages are used (@thm-dcfl-endmarker). The full proofs of @thm-dpda-dcfg and the LR(1) conversion are omitted.

Two examples, a DPDA for $\{0^k1^k\}$ and the handles of the grammars above, are worked in @exm-dpda-0n1n and @exm-handles-dcfg.
