<!-- Added 2026-12-09: examples after Sipser 3e, chapter 10.4 (sumcheck for counting satisfying assignments), own examples. -->

::: {#exm-arithmetize-count .example name="Arithmetizing a formula and counting" level="easy"}

*Problem:* Arithmetize $\varphi=(x_1\vee x_2)\wedge\neg x_3$ (@def-arithmetize-formula), check that the sum over $\{0,1\}^3$ equals $\#\varphi$, and evaluate the polynomial at $(2,3,4)$ over $\mathbb F_7$.

*Solution:*

1. Replace $\vee$ by $a+b-ab$, $\wedge$ by a product and $\neg$ by $1-a$: $p(x_1,x_2,x_3)=(x_1+x_2-x_1x_2)(1-x_3)$.

2. On the Boolean cube $x_3$ and the pair $(x_1,x_2)$ separate: the first factor is $0,1,1,1$ on $(0,0),(0,1),(1,0),(1,1)$, and the second is $1$ for $x_3=0$ and $0$ for $x_3=1$.

3. The sum is $(0+1+1+1)(1+0)=3$. Indeed $\varphi$ is satisfied by $x_3=0$ and any of the three assignments of $(x_1,x_2)$ other than $(0,0)$, so $\#\varphi=3$.

4. At $(2,3,4)$ over $\mathbb F_7$: $x_1+x_2-x_1x_2=2+3-6=-1$ and $1-x_3=-3$, so $p=3$. The polynomial is defined at points that are not Boolean, and the verifier of @thm-sharp-sat-ip computes exactly such values.

:::

::: {#exm-sumcheck-cheat .example name="A false count is caught" level="hard"}

*Problem:* Take $\varphi=(x_1\vee x_2)\wedge\neg x_1$ with $\#\varphi=1$, and work in $\mathbb F_7$ as in @exm-sumcheck. A dishonest prover claims $k=2$. Follow the protocol of @thm-sharp-sat-ip.

*Solution:*

1. To pass round 1 the prover must send a polynomial with $\tilde T_1(0)+\tilde T_1(1)=2$. The true one is $T_1(z)=1-z^2$ with sum $1$. A convenient lie is $\tilde T_1(z)=1+z-z^2$, with $\tilde T_1(0)=\tilde T_1(1)=1$.

2. $\tilde T_1-T_1=z$ has the single root $0$, so $\tilde T_1(r_1)=T_1(r_1)$ only if $r_1=0$, probability $\tfrac17$. Say $V$ picks $r_1=3$: then $\tilde T_1(3)=1+3-9\equiv2$, while the true value is $T_1(3)\equiv6$.

3. In round 2 the prover must send $\tilde T_2$ with $\tilde T_2(0)+\tilde T_2(1)=2$. The true $T_2(z)=4z-6$ has sum $6$, so the prover must again lie. For instance $\tilde T_2(z)=4z-1$ with $-1+3=2$ passes.

4. $V$ picks $r_2=5$ and computes $\tilde T_2(5)=19\equiv5$. It evaluates $p(3,5)=(3+5-15)(1-3)=14\equiv0$ itself.

5. The final check $\tilde T_2(5)=p(3,5)$ reads $5=0$ and fails, so $V$ rejects. The prover survives only if some $r_i$ is a root of the difference of its false polynomial and the true one, probability at most $n/q$ per round (@thm-sharp-sat-ip).

:::

::: {#exm-unsat-certificate .example name="A run for an unsatisfiable formula" level="easy"}

*Problem:* Show how the protocol certifies that $\varphi=x_1\wedge\neg x_1$ is unsatisfiable, by proving $\langle\varphi,0\rangle\in\#\mathit{SAT}$ (@cor-conp-in-ip), over $\mathbb F_7$.

*Solution:*

1. The arithmetization is $p(x_1)=x_1(1-x_1)$, which is $0$ at both Boolean points, so $\#\varphi=0$.

2. There is one variable, hence one round. The honest prover sends $T_1(z)=p(z)=z-z^2$. $V$ checks $T_1(0)+T_1(1)=0+0=0=k$.

3. $V$ picks $r_1=4$ and checks $T_1(4)=4-16=-12\equiv2$ against $p(4)=4(1-4)=-12\equiv2$. The check passes, so $V$ accepts.

4. Had the prover claimed that $\varphi$ is satisfiable, say $k=1$, it would have to send some $\tilde T_1\ne p$ with $\tilde T_1(0)+\tilde T_1(1)=1$, and $V$ would catch it unless $r_1$ is a root of $\tilde T_1-p$, a nonzero polynomial of degree at most $2$.

:::
