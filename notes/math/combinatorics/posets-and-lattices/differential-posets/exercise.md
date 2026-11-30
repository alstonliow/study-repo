::: {.problem #prob-mit18212ps-2-q8 origin="external" source="mit18212ps-2-q8"}
(a) Show that the Fibonacci number $F_{n+1}$ equals the number of compositions of $n$ with all parts equal to $1$ or $2$, that is, the number of ordered sequences $c_1\dots c_l$ such that $c_1+\dots+c_l=n$ and all $c_i\in\{1,2\}$. For example,
$$F_6=\#\{11111,1112,1121,1211,2111,122,212,221\}=8.$$
(b) In class, we gave a recursive construction of the differential poset $F$ called the Fibonacci lattice. Give a nonrecursive description of $F$ as a certain order relation on compositions with parts equal to $1$ or $2$.

(c) Prove that $F$ is indeed a lattice.
:::

::: {.problem #prob-mit18212ps-2-q9 origin="external" source="mit18212ps-2-q9"}
Let $W_n$ be the number of walks with $2n$ steps on the Hasse diagram of the Young's lattice $Y$ that start and end at the minimal element $\hat0=(0)$. (The walks can have up and down steps in any order.)

For example, $W_2=3$, because there are $3$ walks with $4$ steps:
$$(0)\to(1)\to(2)\to(1)\to(0),$$
$$(0)\to(1)\to(1,1)\to(1)\to(0),$$
$$(0)\to(1)\to(0)\to(1)\to(0).$$
Show that $W_n$ equals the number of perfect matchings in the complete graph $K_{2n}$. Find a closed formula for $W_n$.
:::

::: {.problem #prob-mit18212ps-2-q10 origin="external" source="mit18212ps-2-q10"}
Let $X$ and $D$ be two operators that act on polynomials $f(x)$ as follows: $X\colon f(x)\mapsto xf(x)$ and $D\colon f(x)\mapsto f'(x)$. For $n\ge0$, define the polynomials $f_n(x):=(X+D)^n(1)$. For example, $f_0=1$, $f_1=x$, $f_2=x^2+1$, $f_3=x^3+3x$. Calculate the constant term $f_n(0)$ of the polynomial $f_n$.
:::
