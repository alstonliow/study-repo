<!-- Added 2026-12-09: examples after Sipser 3e, chapter 10.2 (equivalence of read-once branching programs), own examples. -->

::: {#exm-robp-parity .example name="Parity of three variables as an ROBP" level="medium"}

*Problem:* Build a read-once branching program for $x_1\oplus x_2\oplus x_3$ (@def-branching-program), then evaluate its arithmetization at $(2,3,4)$ over $\mathbb F_7$ (@def-arithmetization-bp).

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[state] (1) at (0,0) {$x_1$};
\node[state] (a) at (-1.6,-1.5) {$x_2$};
\node[state] (b) at (1.6,-1.5) {$x_2$};
\node[state] (c) at (-1.6,-3.0) {$x_3$};
\node[state] (d) at (1.6,-3.0) {$x_3$};
\node[box] (o0) at (-1.6,-4.5) {$0$};
\node[box] (o1) at (1.6,-4.5) {$1$};
\draw[start] (1.west) -- ++(-0.6,0);
\draw[trans] (1) -- node[edge label] {0} (a);
\draw[trans] (1) -- node[edge label] {1} (b);
\draw[trans] (a) -- node[edge label] {0} (c);
\draw[trans] (a) -- node[edge label, near start] {1} (d);
\draw[trans] (b) -- node[edge label, near start] {0} (d);
\draw[trans] (b) -- node[edge label] {1} (c);
\draw[trans] (c) -- node[edge label] {0} (o0);
\draw[trans] (c) -- node[edge label, near start] {1} (o1);
\draw[trans] (d) -- node[edge label, near start] {0} (o1);
\draw[trans] (d) -- node[edge label] {1} (o0);
\end{tikzpicture}
\end{center}
```

*Solution:*

1. After reading some variables only the parity so far matters. So each layer needs two nodes: "even so far" and "odd so far". The start queries $x_1$, the next layer queries $x_2$, the last layer queries $x_3$.

2. Reading $0$ keeps the parity and reading $1$ flips it. After $x_3$ the "odd" outcome goes to output $1$.

3. Arithmetize with $(a_1,a_2,a_3)=(2,3,4)$. The start has value $1$. The two $x_2$ nodes get $1\cdot(1-2)=-1$ (reading $0$) and $1\cdot2=2$ (reading $1$).

4. The left $x_3$ node (even) collects $(-1)(1-3)+2\cdot3=2+6=8\equiv1$. The right $x_3$ node (odd) collects $(-1)\cdot3+2(1-3)=-3-4=-7\equiv0$.

5. Output $1$ receives $1\cdot4+0\cdot(1-4)=4$, and output $0$ receives $1\cdot(1-4)+0\cdot4=-3\equiv4$. They sum to $8\equiv1$, as they must.

6. Check by the closed form $\tfrac12\big(1-\prod_i(1-2a_i)\big)$: $(1-4)(1-6)(1-8)=-105$, and $\tfrac12(1+105)=53\equiv4\pmod 7$. The two computations agree.

:::

::: {#exm-schwartz-zippel-tight .example name="Counting the bad points of a difference polynomial" level="easy"}

*Problem:* Let $B_1$ compute $x_1\wedge x_2$ and $B_2$ compute $x_1$. Over $\mathbb F_7$, how many of the $49$ points $(a_1,a_2)$ fool the test of @thm-eq-robp-bpp, and how does this compare with the bound of @thm-schwartz-zippel?

*Solution:*

1. The arithmetizations are $p_{B_1}=x_1x_2$ and $p_{B_2}=x_1$. The programs are inequivalent, and the difference is $p=x_1x_2-x_1=-x_1(1-x_2)$, a nonzero polynomial of degree $1$ in each variable.

2. The test is fooled exactly when $p(a_1,a_2)=0$, that is $a_1=0$ or $a_2=1$.

3. There are $7$ points with $a_1=0$ and $7$ points with $a_2=1$, and the point $(0,1)$ is counted twice. So there are $7+7-1=13$ bad points.

4. The probability of being fooled is $\tfrac{13}{49}$. The bound is $\tfrac{md}{q}=\tfrac{2\cdot1}{7}=\tfrac{14}{49}$, so the bound is nearly tight.

5. On Boolean points only, the test is fooled whenever $a_1=0$ or $a_2=1$ as well, probability $\tfrac34$; this is why the test is run over a field much larger than $\{0,1\}$.

:::

::: {#exm-random-boolean-test-fails .example name="Why random Boolean inputs do not work" level="medium"}

*Problem:* Let $B_1$ test whether all $m=3$ variables are $1$ and let $B_2$ always output $0$. Compare the chance that a uniformly random Boolean point separates them with the chance that a random point of $\mathbb F_{11}$ does (@thm-eq-robp-bpp).

*Solution:*

1. The programs differ only on the assignment $(1,1,1)$, so a random Boolean point separates them with probability $\tfrac18$, and in general $2^{-m}$. Repetition would need exponentially many trials.

2. Over a field, $p_{B_1}=x_1x_2x_3$ and $p_{B_2}=0$. The test separates them iff $a_1a_2a_3\ne0$, that is, iff no coordinate is $0$.

3. With $q=11\ge3m=9$ this has probability $\left(\tfrac{10}{11}\right)^3\approx0.751$.

4. The Schwartz–Zippel guarantee is $1-\tfrac mq=1-\tfrac3{11}\approx0.727$. The true value $0.751$ meets the guarantee, and it does so for every $m$: separation is likely because the difference polynomial is nonzero, even though it is nonzero on a single Boolean point.

:::
