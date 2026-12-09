<!-- Added 2026-12-09: examples after CLRS 3e (Section 30.3, Figures 30.4 and 30.5) in our own words. -->

::: {#exm-bit-reversal-butterflies .example name="Bit reversal and butterfly stages for N = 8" level="easy"}

*Problem:* For the radix-2 transform of size $N=8$, find the order in which the inputs must be stored so that the stages can be done in place from the bottom up, and count the butterflies.

*Solution:*

1. Unrolling the even/odd split of @thm-fft three times, the leaves of the recursion tree hold the inputs in the order $x_0,x_4,x_2,x_6,x_1,x_5,x_3,x_7$.

2. This is the bit-reversal permutation: write each index in $3$ bits and reverse them. For example $1=001_2\mapsto100_2=4$, $3=011_2\mapsto110_2=6$, and $5=101_2\mapsto101_2=5$. The sequence $0,\dots,7$ becomes
$$
000,\ 100,\ 010,\ 110,\ 001,\ 101,\ 011,\ 111,
$$
that is $0,4,2,6,1,5,3,7$ in decimal. Reason: the lowest bit of the index decides the left or right half at the top split, the next bit decides the next split, and so on, so the leaf position reads the bits in reverse.

3. Stage $s=1,2,3$ combines blocks of length $2^{s-1}$ into blocks of length $2^s$. Each block of length $2^s$ is combined by $2^{s-1}$ butterflies $(a,b)\mapsto(a+\omega b,\ a-\omega b)$, and $N/2^s$ blocks exist.

4. So every stage has $\frac N{2^s}\cdot2^{s-1}=\frac N2=4$ butterflies, and the three stages have $12=\frac N2\log_2N$ butterflies. By step 3 of the proof of @cor-fft-operation-count, each costs $10$ real flops, so the transform costs $120$ real flops, the $5N\log_2N$ count of that corollary.

5. All butterflies in one stage touch disjoint pairs of positions, so they can run in parallel: the depth of the circuit is $\log_2N=3$.

:::

::: {#exm-cooley-tukey-four .example name="Cooley–Tukey for N = 4 as a two-dimensional transform" level="medium"}

*Problem:* Compute $y_k=\sum_{n=0}^3x_n\omega_4^{nk}$ with $\omega_4=-i$ for $x=(1,2,3,4)$ by @thm-cooley-tukey-general with $N_1=N_2=2$.

*Solution:*

1. Write $n=2n_2+n_1$ and $k=2k_1+k_2$. The rows are indexed by $n_1$: row $0$ holds $x_0,x_2=1,3$, and row $1$ holds $x_1,x_3=2,4$.

2. Transform each row by a size-$2$ DFT ($\omega_2=-1$): row $0$ gives $1+3=4$ and $1-3=-2$ (for $k_2=0,1$). Row $1$ gives $2+4=6$ and $2-4=-2$.

3. Multiply by the twiddle factors $\omega_4^{n_1k_2}$. Only the entry with $n_1=1$, $k_2=1$ has a factor other than $1$: $-2\cdot\omega_4=-2\cdot(-i)=2i$. The array is now
$$
\begin{pmatrix}4&-2\\6&2i\end{pmatrix}.
$$

4. Transform each column by a size-$2$ DFT over $n_1$. Column $k_2=0$: $4+6=10$ and $4-6=-2$. Column $k_2=1$: $-2+2i$ and $-2-2i$.

5. Read the output as $y_{2k_1+k_2}$: $y_0=10$, $y_1=-2+2i$ (column $k_2=1$, $k_1=0$), $y_2=-2$, $y_3=-2-2i$.

6. Check directly: $y_1=1+2(-i)+3(-1)+4(i)=-2+2i$, and $y_3=1+2(i)+3(-1)+4(-i)=-2-2i$. Both match.

7. This is the same computation as two butterfly stages on the bit-reversed input $(1,3,2,4)$ of @exm-bit-reversal-butterflies: the first stage gives the row transforms, the second applies the twiddle and the column transforms.

:::
