<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-2-q4" status="draft"}
a. 1. Pick $a\ne a'$ and $b\ne b'$ in $\mathcal X$ and query $F_1$ at $(a,b)$, $(a',b)$, $(a,b')$, $(a',b')$, getting $y_{11},y_{21},y_{12},y_{22}$.
2. For $F_1$: $y_{11}\oplus y_{21}\oplus y_{12}\oplus y_{22}=F(k_1,a)\oplus F(k_2,b)\oplus F(k_1,a')\oplus F(k_2,b)\oplus F(k_1,a)\oplus F(k_2,b')\oplus F(k_1,a')\oplus F(k_2,b')=0$, since every term appears twice.
3. For a random function the four outputs are independent uniform (the four inputs are distinct), so their XOR is $0$ with probability $2^{-n}$.
4. $A_1$ outputs $1$ iff the XOR is $0$. Its advantage is $1-2^{-n}$.

b. 1. Query $x$ (any value) and read $F_2(k,x)=(y_1,y_2)$ with $y_1=F(k,x)$, $y_2=F(k,y_1)$.
2. Query $y_1$ and read $(z_1,z_2)$. For $F_2$, $z_1=F(k,y_1)=y_2$.
3. For a random function $z_1$ is uniform and independent of $y_2$ (assuming $y_1\ne x$, which holds except with probability $2^{-n}$), so $z_1=y_2$ with probability $2^{-n}$.
4. $A_2$ outputs $1$ iff $z_1=y_2$. Its advantage is at least $1-2\cdot2^{-n}$.

c. 1. Let $A_3$ be an adversary with oracle access that distinguishes $F_3(k,\cdot)$ from a random function with advantage $\varepsilon$.
2. Construct $B$ with oracle $g$ (either $F(k,\cdot)$ or a random function $f$). $B$ runs $A_3$ and answers each query $x$ with $g(x)\oplus x$, then outputs $A_3$'s output.
3. If $g=F(k,\cdot)$, the answers are $F(k,x)\oplus x=F_3(k,x)$, exactly the first experiment of $A_3$.
4. If $g=f$ is a random function, then $x\mapsto f(x)\oplus x$ is also a uniformly random function: for distinct $x$ the values $f(x)$ are independent and uniform, and XOR with the fixed $x$ is a bijection of $\mathcal Y$. So the answers are those of a random function, the second experiment of $A_3$.
5. Hence $B$ has the same advantage $\varepsilon$ against $F$. If $F$ is a secure PRF, $\varepsilon$ is negligible, and $F_3$ is a secure PRF.
:::

::: {.solution for="prob-cs255hw-2-q5" status="draft"}
a. 1. Query $x_1\ne x_2$ and get $c_1=E_1(k_1,x_1)$, $c_2=E_1(k_1,x_2)$.
2. For $E_1$, $c_1\oplus c_2=\pi(x_1)\oplus\pi(x_2)$, and the adversary can compute the right side since $\pi$ is public.
3. For a random permutation $\rho$, $\rho(x_1)\oplus\rho(x_2)$ equals a given fixed value with probability about $1/(2^n-1)$.
4. The adversary outputs $1$ iff $c_1\oplus c_2=\pi(x_1)\oplus\pi(x_2)$, with advantage $1-O(2^{-n})$.

b. 1. Query $x_1$ and get $c_1=\pi(x_1\oplus k_0)$. Compute $k_0=x_1\oplus\pi^{-1}(c_1)$, since $\pi^{-1}$ is public.
2. Query a second point $x_2\ne x_1$ and get $c_2$. Check whether $c_2=\pi(x_2\oplus k_0)$.
3. For $E_2$ the check always succeeds. For a random permutation $\rho$ the value $\rho(x_2)$ equals the prescribed value with probability $1/(2^n-1)$.
4. The advantage is $1-O(2^{-n})$.
:::
