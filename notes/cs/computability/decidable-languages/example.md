<!-- Added 2026-12-09: examples in our own words; the decision procedures are those of the theorems of this note. -->

::: {#exm-grammar-emptiness-marking .example name="Marking variables to test emptiness of a grammar" level="easy"}

*Problem:* Decide with the marking algorithm of @thm-acfg-decidable whether $L(G_1)=\emptyset$ and $L(G_2)=\emptyset$, where $G_1$ has rules $S\to AB$, $A\to aA$, $B\to b$ and $G_2$ has the rules of $G_1$ plus $A\to a$.

*Solution:*

1. For $G_1$, mark the terminals $a,b$. A variable is marked when it has a rule whose right-hand side consists of marked symbols.

2. Round 1: $B\to b$ has only marked symbols, so mark $B$. The rule $A\to aA$ needs $A$ itself marked, and $S\to AB$ needs $A$; nothing else is marked.

3. Round 2: no rule gains a fully marked right-hand side, so the algorithm stops with $S$ unmarked. Hence $L(G_1)=\emptyset$: every derivation keeps a variable $A$ that is rewritten to $aA$ forever.

4. For $G_2$: round 1 marks $A$ (from $A\to a$) and $B$; round 2 marks $S$ (from $S\to AB$, all symbols marked). The start variable is marked, so $L(G_2)\ne\emptyset$; indeed $S\Rightarrow AB\Rightarrow aB\Rightarrow ab$.

5. The order of marking even builds a derivation: $S$ was marked because of $A$ and $B$, which were marked through $A\to a$ and $B\to b$.

:::

::: {#exm-cnf-derivation-length .example name="Why a bounded search decides membership in a grammar" level="medium"}

*Problem:* The grammar $G$ in Chomsky normal form has rules $S\to AB\mid AC$, $C\to SB$, $A\to a$, $B\to b$. Use @thm-acfg-decidable to decide whether $G$ generates $aabb$ and $aab$.

*Solution:*

1. In Chomsky normal form each derivation step of a string of length $n\ge1$ either splits one variable into two (a rule $X\to YZ$) or turns a variable into a terminal. Starting from one variable, we need $n-1$ splits to reach $n$ variables and then $n$ terminal steps, in total exactly $2n-1$ steps.

2. For $w=aabb$ we need $2\cdot4-1=7$ steps. There are finitely many 7-step derivations (at most $2$ rules apply per variable), and one of them is

$$
S\Rightarrow AC\Rightarrow aC\Rightarrow aSB\Rightarrow aABB\Rightarrow aaBB\Rightarrow aabB\Rightarrow aabb.
$$

   So the decider accepts $\langle G,aabb\rangle$.

3. For $w=aab$ we need $5$ steps. A derivation starts with $S\Rightarrow AB$ or $S\Rightarrow AC$. From $AB$ the only continuation is $A\to a$, $B\to b$, which yields $ab$. From $AC$ the next step must be $C\to SB$ (the only rule for $C$), giving $A\,S\,B$ and then $a\,w_S\,b$, where $w_S$ is what $S$ derives. For this to be $aab$ we need $w_S=a$, but every string derived from $S$ has length at least $2$. So no derivation of $aab$ exists, and the decider rejects after checking the finitely many 5-step derivations.

4. The bound $2n-1$ is the point: without it, a search over derivations of $G$ might never stop.

:::

::: {#exm-eqdfa-symmetric-difference .example name="Comparing two DFAs through their symmetric difference" level="medium"}

*Problem:* Let $A$ be the DFA that counts the number of $1$'s modulo $2$ (accepting residue $0$) and $B$ the DFA that counts it modulo $4$ (accepting residue $0$). Decide $\langle A,B\rangle\in EQ_{\mathsf{DFA}}$ as in @thm-edfa-decidable.

*Solution:*

1. The product DFA $C$ for the symmetric difference has states $(a,b)$ with $a\in\{0,1\}$, $b\in\{0,\dots,3\}$ the two counters, start state $(0,0)$, and the transition $(a,b)\xrightarrow{1}(a+1\bmod 2,\,b+1\bmod 4)$, $(a,b)\xrightarrow{0}(a,b)$.

2. A pair is accepting for $C$ if exactly one of $a=0$ and $b=0$ holds: for instance $(0,2)$ is accepting, $(0,0)$ and $(1,1)$ are not.

3. Run the marking algorithm of the proof of @thm-edfa-decidable from $(0,0)$. Round 1 marks $(1,1)$ by a $1$-transition. Round 2 marks $(0,2)$ from $(1,1)$.

4. A marked state is accepting, so $L(C)\ne\emptyset$ and the answer is reject: $L(A)\ne L(B)$.

5. Following the marked path gives a witness: the string $11$ has two $1$'s, so $A$ accepts it, while $B$ rejects it ($2\not\equiv0\pmod4$).

:::
