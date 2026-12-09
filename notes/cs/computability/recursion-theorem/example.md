<!-- Added 2026-12-09: own examples (the book's recursion-theorem examples are not reused) in our own words. -->

::: {#exm-quine-program .example name="A program that prints itself" level="easy"}

*Problem:* Write a Python program that prints its own source and explain how it mirrors the machine $\mathrm{SELF}$ of @def-self-machine.

*Solution:*

1. The program is the single line

```python
s='s=%r;print(s%%s)';print(s%s)
```

2. The first statement stores in the variable `s` a string that contains a template of the whole program with a hole `%r`. This is the part $A$: it holds the text of $B$.

3. The second statement `print(s%s)` fills the hole with the printed form of `s` itself (`%r` puts quotation marks around it) and prints the result. This is the part $B$: it takes the text it was given and rebuilds the whole program, the way $B$ applies $q$ to $\langle B\rangle$ to get $\langle A\rangle$ and then prints both.

4. The result of filling the template is `s='s=%r;print(s%%s)';print(s%s)`, character for character the source line. Each part is defined without referring to the whole program: the template does not contain itself, it is only inserted into itself once.

:::

::: {#exm-self-length .example name="A machine that knows its own size" level="medium"}

*Problem:* Use @thm-recursion-theorem-tm to build a TM $R$ with $L(R)=\{w: |w|=|\langle R\rangle|\}$.

*Solution:*

1. Let $T$ compute $t(\langle R\rangle,w)$: accept iff $|w|=|\langle R\rangle|$ (compare two lengths by crossing off symbols pairwise).

2. By the recursion theorem there is a machine $R$ that on input $w$ behaves as $t(\langle R\rangle,w)$, where $\langle R\rangle$ is its own description.

3. So $R$ accepts exactly the strings whose length equals the length of $R$'s description. This language consists of all strings of a single length $n=|\langle R\rangle|$; it is finite and $R$ decides it.

4. Writing the length of $\langle R\rangle$ directly into $R$ does not work: the number written depends on the size of the machine that contains it (the digits would change the length). The recursion theorem removes this circularity.

:::

::: {#exm-fixed-point-swap .example name="A fixed point of swapping accept and reject" level="hard"}

*Problem:* Let $f$ take $\langle M\rangle$ to the description of $M$ with $q_{\text{acc}}$ and $q_{\text{rej}}$ interchanged. Find a TM $F$ from @thm-fixed-point that is equivalent to $f(\langle F\rangle)$, and identify $L(F)$.

*Solution:*

1. The machine $F$ of the proof: on input $w$, obtain $\langle F\rangle$, compute $\langle G\rangle=f(\langle F\rangle)$, and simulate $G$ on $w$, accepting or rejecting as $G$ does. So $F$ and $G$ accept the same strings: $L(F)=L(G)$.

2. Suppose $F$ halted on some input $w$. It does so by simulating $G$, so $G$ halts on $w$ with some answer $a$, and $F$ gives the same answer $a$.

3. But $G$ is $F$ with the two halting states swapped, so $G$ follows the same computation as $F$ on $w$ and ends in the opposite halting state, giving the answer opposite to $a$. This contradicts step 2.

4. Hence $F$ halts on no input, $L(F)=\emptyset$, and likewise $L(G)=\emptyset$: the fixed point is a machine that loops everywhere.

5. The example shows that the theorem yields equivalence of languages, not a fixed point as a string; $F$ and $G$ are different descriptions with the same language $\emptyset$.

:::
