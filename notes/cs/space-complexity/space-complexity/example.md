<!-- Added 2026-12-09: examples after Sipser 3e (Examples 8.3, 8.4) in our own words. -->

::: {#exm-sat-linear-space .example name="SAT in linear space" level="easy"}

*Problem:* Show that $\mathit{SAT}\in\mathrm{SPACE}(n)$.

*Solution:*

1. *The algorithm.* On input $\langle\phi\rangle$ with variables $x_1,\dots,x_m$, go through the $2^m$ assignments in counting order, starting from $0\cdots0$. For each, evaluate $\phi$; accept as soon as one evaluation gives true, and reject after the last assignment.

2. *Space.* The only data kept between rounds is the current assignment, $m$ bits. Evaluating $\phi$ on it needs a bounded number of extra cells per subformula visited at a time, so $O(n)$ cells; they are erased and reused at the next round. Since $m\le n$, the total is $O(n)$.

3. *Contrast with time.* The loop takes $2^m$ rounds, so the time is exponential; it is the reuse of the same cells that keeps the space linear. This is the idea behind $\mathrm{NP}\subseteq\mathrm{PSPACE}$ (@thm-time-space-relations).

4. *Tiny case.* For $\phi=(x_1\vee x_2)\wedge\bar x_1$ the assignments tried are $00$ (false), $01$ (true, accept). Only two bits of assignment are ever stored.

:::

::: {#exm-allnfa-complement .example name="Non-universality of an NFA in nondeterministic linear space" level="hard"}

*Problem:* Let $\mathit{ALL}_{\mathrm{NFA}}=\{\langle A\rangle: A \text{ is an NFA with } L(A)=\Sigma^*\}$. Give a nondeterministic linear-space algorithm for its complement.

*Solution:*

1. *Idea.* $L(A)\ne\Sigma^*$ iff some string $w$ is rejected, i.e. no state reached after reading $w$ is accepting. The machine guesses such a $w$ one symbol at a time without ever writing $w$ down.

2. *What is stored.* A set $S$ of states of $A$, written as one bit per state. Start with $S=\{q_0\}$ (closed under $\varepsilon$-moves if present).

3. *One step.* Guess a symbol $a\in\Sigma$ and replace $S$ by the set of states reachable from $S$ by reading $a$ (and following $\varepsilon$-moves). This needs the transition table of $A$, which is part of the input, and $|Q|$ bits for the new set.

4. *Halting.* After any step the machine may stop guessing. It accepts iff $S$ contains no accepting state. To stop an unbounded run, a step counter up to $2^{|Q|}$ is kept, which takes $|Q|$ bits; if it overflows, the branch rejects. This is enough because a set of states repeats after $2^{|Q|}$ steps, so a rejected string, if one exists, has one of length less than $2^{|Q|}$.

5. *Correctness.* After guessing $w=a_1\cdots a_j$, the set $S$ is exactly the set of states of $A$ reachable on $w$. So some branch accepts iff some $w$ has no accepting state in its reachable set, iff $L(A)\ne\Sigma^*$.

6. *Space.* The set $S$, the counter and a few pointers into $\langle A\rangle$ need $O(|Q|+\log|\langle A\rangle|)\subseteq O(n)$ cells.

7. *Small instance.* Let $A$ have states $q_0,q_1$ with $q_0$ the start state and the only accepting state, transitions $q_0\xrightarrow{1}q_0$, $q_0\xrightarrow{0}q_1$ and $q_1\xrightarrow{0,1}q_1$, so $L(A)=1^*$. The branch that guesses the single symbol $0$ reaches $S=\{q_1\}$, which has no accepting state, so it accepts: $0$ is rejected by $A$ and $L(A)\ne\Sigma^*$. If $q_1$ is made accepting as well, then every reachable set, $\{q_0\}$ or $\{q_1\}$, contains an accepting state, so no branch accepts, and indeed $L(A)=\Sigma^*$.

:::
