<!-- Added 2026-12-09: examples after Sipser 3e (Example 6.9, Example 6.10) in our own words, plus own examples. -->

::: {#exm-formula-sentence-truth .example name="Formulas, sentences, and truth depending on the model" level="easy"}

*Problem:* Decide which of $R_1(x_1)\wedge R_2(x_1,x_2,x_3)$, $\forall x_1\,\big(R_1(x_1)\wedge R_2(x_1,x_2,x_3)\big)$ and $\forall x_1\exists x_2\exists x_3\,\big(R_1(x_1)\wedge R_2(x_1,x_2,x_3)\big)$ are sentences, and decide the truth of $\phi=\forall x\forall y\,(x\le y\vee y\le x)$ in the models $(\mathbb N,\le)$ and $(\mathbb N,<)$ (@def-theory-of-model).

*Solution:*

1. A sentence has no free variables. In the first formula $x_1,x_2,x_3$ are all free. In the second, $x_1$ is bound but $x_2,x_3$ are free. In the third every variable is bound by a quantifier, so only the third is a sentence.

2. A formula has a truth value only in a model, which says which relation each symbol stands for. Take $\phi$ with $\le$.

3. In $(\mathbb N,\le)$: for any $a,b\in\mathbb N$ either $a\le b$ or $b\le a$, so $\phi$ is true and $\langle\phi\rangle\in\mathrm{Th}(\mathbb N,\le)$.

4. In $(\mathbb N,<)$ the same formula reads $\forall x\forall y\,(x<y\vee y<x)$. It fails at $x=y=0$, so it is false and $\langle\phi\rangle\notin\mathrm{Th}(\mathbb N,<)$.

:::

::: {#exm-presburger-even-automaton .example name="An automaton for evenness from a quantified formula" level="medium"}

*Problem:* Following the proof of @thm-presburger-decidable, build the automaton for $\exists y\,(y+y=x)$ from the automaton for $y+y=x$.

*Solution:*

1. Write $y$ and $x$ in binary, least significant bit first, and read the pair of bits $(y_i,x_i)$ at step $i$. The state is the carry $c\in\{0,1\}$ of the addition $y+y$, starting at $c=0$.

2. At a step with carry $c$ and bit $y_i$, the sum is $2y_i+c$. Its bit is $c$ (since $2y_i$ is even) and the new carry is $y_i$ (as $2y_i+c\le 3$). So the automaton for $y+y=x$ accepts the columns with $x_i=c$ at every step, moves to carry $y_i$, and accepts if the final carry is $0$.

3. Now apply the existential step: the automaton for $\exists y$ reads only the bits of $x$ and guesses $y_i$. From carry $c$ it reads $x_i=c$ and moves to carry $0$ or $1$, as the guess $y_i$ decides.

4. In @fig-logical-theories-ex-1 the state $c_0$ is initial and accepting. Reading $x_1=0$ from $c_0$ is possible; reading $1$ in $c_0$ is not, so the first bit of $x$ must be $0$.

5. From then on the guess lets the automaton choose any carry, so any later bit is possible. The language is the set of encodings whose first (least significant) bit is $0$: the even numbers, as it should be for $\exists y\,(y+y=x)$.

6. Complementing the DFA obtained from this NFA gives the automaton for $\neg\exists y\,(y+y=x)$, which accepts the odd numbers; this is the universal step of the proof.

:::

::: {#fig-logical-theories-ex-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[accept state] (0) at (0,0) {$c_0$};
\node[state] (1) at (3.4,0) {$c_1$};
\draw[start] (0.west) -- ++(-0.6,0);
\draw (0) edge[trans, loop above] node[edge label] {0} (0);
\draw (0) edge[trans, bend left=20] node[edge label] {0} (1);
\draw (1) edge[trans, bend left=20] node[edge label] {1} (0);
\draw (1) edge[trans, loop above] node[edge label] {1} (1);
\end{tikzpicture}
\end{center}
```

The NFA for $\exists y\,(y+y=x)$ in @exm-presburger-even-automaton, reading the bits of $x$ from the least significant bit; the state is the carry of $y+y$.

:::

::: {#exm-prime-formula .example name="Defining primality with plus and times" level="medium"}

*Problem:* In $(\mathbb N,+,\times)$ write a formula $\mathrm{Prime}(x)$ that holds exactly for the prime numbers, using only $+$, $\times$, equality, connectives and quantifiers.

*Solution:*

1. First the constants. The number $1$ is the element with $u\times v=v$ for all $v$: let $\mathrm{One}(u)=\forall v\,(u\times v=v)$. The number $0$ satisfies $\mathrm{Zero}(u)=\forall v\,(u+v=v)$.

2. A number $x$ is prime iff $x\ne 0$, $x\ne1$ and every factorization $x=y\times z$ has $y=x$ or $z=x$ (so the other factor is $1$). In symbols:

$$
\mathrm{Prime}(x)=\neg\mathrm{Zero}(x)\wedge\neg\mathrm{One}(x)\wedge\forall y\,\forall z\,\big(y\times z=x\to (y=x\vee z=x)\big),
$$

where $\to$ abbreviates $\neg(\cdot)\vee(\cdot)$.

3. Check on $x=6$: $y=2,z=3$ gives $y\times z=x$ but neither factor equals $6$, so $\mathrm{Prime}(6)$ is false. For $x=7$ the only factorizations are $1\times7$ and $7\times1$, so $\mathrm{Prime}(7)$ is true.

4. The sentence $\forall n\,\exists x\,(x>n\wedge\mathrm{Prime}(x))$ then says that there are infinitely many primes (where $x>n$ is $\exists d\,(\neg\mathrm{Zero}(d)\wedge n+d=x)$). This is the kind of statement that the formulas $\phi_{M,w}$ of @thm-arithmetic-undecidable build on: multiplication gives enough expressiveness to talk about divisibility, digits, and eventually computation histories.

:::
