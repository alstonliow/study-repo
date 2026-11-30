::: {.problem #prob-mit18226f22-6-q1 origin="external" source="mit18226f22-6-q1"}
Let $G=(V,E)$ be a graph. Color every edge with red or blue independently and uniformly at random. Let $E_0$ be the set of red edges and $E_1$ the set of blue edges. Let $G_i=(V,E_i)$ for each $i=0,1$. Prove that
$$\mathbb P(G_0\text{ and }G_1\text{ are both connected})\le\mathbb P(G_0\text{ is connected})^2.$$
:::

::: {.problem #prob-mit18226f22-6-q2 origin="external" source="mit18226f22-6-q2"}
A set family $\mathcal F$ is *intersecting* if $A\cap B\ne\emptyset$ for all $A,B\in\mathcal F$. Let $\mathcal F_1,\dots,\mathcal F_k$ each be a collection of subsets of $[n]$ and suppose that each $\mathcal F_i$ is intersecting. Prove that $\bigl|\bigcup_{i=1}^k\mathcal F_i\bigr|\le2^n-2^{n-k}$.
:::

::: {.problem #prob-mit18226f22-6-q3 origin="external" source="mit18226f22-6-q3"}
*Percolation.* Let $G_{m,n}$ be the grid graph on vertex set $[m]\times[n]$ ($m$ vertices wide and $n$ vertices tall). A *horizontal crossing* is a path that connects some left-most vertex to some right-most vertex. See below for an example of a horizontal crossing in $G_{7,5}$.

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.55]
\node[small vertex] (g00) at (0,0) {};
\node[small vertex] (g01) at (0,1) {};
\node[small vertex] (g02) at (0,2) {};
\node[small vertex] (g03) at (0,3) {};
\node[small vertex] (g04) at (0,4) {};
\node[small vertex] (g10) at (1,0) {};
\node[small vertex] (g11) at (1,1) {};
\node[small vertex] (g12) at (1,2) {};
\node[small vertex] (g13) at (1,3) {};
\node[small vertex] (g14) at (1,4) {};
\node[small vertex] (g20) at (2,0) {};
\node[small vertex] (g21) at (2,1) {};
\node[small vertex] (g22) at (2,2) {};
\node[small vertex] (g23) at (2,3) {};
\node[small vertex] (g24) at (2,4) {};
\node[small vertex] (g30) at (3,0) {};
\node[small vertex] (g31) at (3,1) {};
\node[small vertex] (g32) at (3,2) {};
\node[small vertex] (g33) at (3,3) {};
\node[small vertex] (g34) at (3,4) {};
\node[small vertex] (g40) at (4,0) {};
\node[small vertex] (g41) at (4,1) {};
\node[small vertex] (g42) at (4,2) {};
\node[small vertex] (g43) at (4,3) {};
\node[small vertex] (g44) at (4,4) {};
\node[small vertex] (g50) at (5,0) {};
\node[small vertex] (g51) at (5,1) {};
\node[small vertex] (g52) at (5,2) {};
\node[small vertex] (g53) at (5,3) {};
\node[small vertex] (g54) at (5,4) {};
\node[small vertex] (g60) at (6,0) {};
\node[small vertex] (g61) at (6,1) {};
\node[small vertex] (g62) at (6,2) {};
\node[small vertex] (g63) at (6,3) {};
\node[small vertex] (g64) at (6,4) {};
\draw[faint] (g00)--(g10);
\draw[faint] (g00)--(g01);
\draw[faint] (g01)--(g11);
\draw[faint] (g01)--(g02);
\draw[faint] (g02)--(g12);
\draw[faint] (g02)--(g03);
\draw[faint] (g03)--(g13);
\draw[faint] (g03)--(g04);
\draw[faint] (g04)--(g14);
\draw[faint] (g10)--(g20);
\draw[faint] (g10)--(g11);
\draw[faint] (g11)--(g21);
\draw[faint] (g11)--(g12);
\draw[faint] (g12)--(g22);
\draw[faint] (g12)--(g13);
\draw[faint] (g13)--(g23);
\draw[faint] (g13)--(g14);
\draw[faint] (g14)--(g24);
\draw[faint] (g20)--(g30);
\draw[faint] (g20)--(g21);
\draw[faint] (g21)--(g31);
\draw[faint] (g21)--(g22);
\draw[faint] (g22)--(g32);
\draw[faint] (g22)--(g23);
\draw[faint] (g23)--(g33);
\draw[faint] (g23)--(g24);
\draw[faint] (g24)--(g34);
\draw[faint] (g30)--(g40);
\draw[faint] (g30)--(g31);
\draw[faint] (g31)--(g41);
\draw[faint] (g31)--(g32);
\draw[faint] (g32)--(g42);
\draw[faint] (g32)--(g33);
\draw[faint] (g33)--(g43);
\draw[faint] (g33)--(g34);
\draw[faint] (g34)--(g44);
\draw[faint] (g40)--(g50);
\draw[faint] (g40)--(g41);
\draw[faint] (g41)--(g51);
\draw[faint] (g41)--(g42);
\draw[faint] (g42)--(g52);
\draw[faint] (g42)--(g43);
\draw[faint] (g43)--(g53);
\draw[faint] (g43)--(g44);
\draw[faint] (g44)--(g54);
\draw[faint] (g50)--(g60);
\draw[faint] (g50)--(g51);
\draw[faint] (g51)--(g61);
\draw[faint] (g51)--(g52);
\draw[faint] (g52)--(g62);
\draw[faint] (g52)--(g53);
\draw[faint] (g53)--(g63);
\draw[faint] (g53)--(g54);
\draw[faint] (g54)--(g64);
\draw[faint] (g60)--(g61);
\draw[faint] (g61)--(g62);
\draw[faint] (g62)--(g63);
\draw[faint] (g63)--(g64);
\draw[hl] (g04)--(g14);
\draw[hl] (g14)--(g13);
\draw[hl] (g13)--(g23);
\draw[hl] (g23)--(g22);
\draw[hl] (g22)--(g32);
\draw[hl] (g32)--(g42);
\draw[hl] (g42)--(g41);
\draw[hl] (g41)--(g51);
\draw[hl] (g51)--(g52);
\draw[hl] (g52)--(g62);
\end{tikzpicture}
\end{center}
```

Let $H_{m,n}$ denote the random subgraph of $G_{m,n}$ obtained by keeping every edge with probability $1/2$ independently.

Let $\mathsf{RSW}(k)$ denote the following statement: there exists a constant $c_k>0$ such that for all positive integers $n$, $\mathbb P(H_{kn,n}\text{ has a horizontal crossing})\ge c_k$.

(a) Prove $\mathsf{RSW}(1)$.

(b) Prove that $\mathsf{RSW}(2)$ implies $\mathsf{RSW}(100)$.

(c) (Challenging) Prove $\mathsf{RSW}(2)$.
:::

::: {.problem #prob-mit18226f22-6-q4 origin="external" source="mit18226f22-6-q4"}
Let $A$ and $B$ be two *independent* increasing events of independent random variables. Prove that there are two disjoint subsets $S$ and $T$ of these random variables so that $A$ depends only on $S$ and $B$ depends only on $T$.
:::

::: {.problem #prob-mit18226f22-6-q5 origin="external" source="mit18226f22-6-q5"}
Let $U_1$ and $U_2$ be increasing events and $D$ a decreasing event of independent Boolean random variables. Suppose $U_1$ and $U_2$ are independent. Prove that $\mathbb P(U_1\mid U_2\cap D)\le\mathbb P(U_1\mid U_2)$.
:::

::: {.problem #prob-mit18226f22-6-q6 origin="external" source="mit18226f22-6-q6"}
*Coupon collector.* Let $s_1,\dots,s_m$ be independent random elements in $[n]$ (not necessarily uniform or identically distributed; chosen with replacement) and $S=\{s_1,\dots,s_m\}$. Let $I$ and $J$ be disjoint subsets of $[n]$. Prove that $\mathbb P(I\cup J\subseteq S)\le\mathbb P(I\subseteq S)\mathbb P(J\subseteq S)$.
:::

::: {.problem #prob-mit18226f22-6-q7 origin="external" source="mit18226f22-6-q7"}
Prove that there exist $c<1$ and $\epsilon>0$ such that if $A_1,\dots,A_k$ are increasing events of independent Boolean random variables with $\mathbb P(A_i)\le\epsilon$ for all $i$, then, letting $X$ denote the number of events $A_i$ that occur, one has $\mathbb P(X=1)\le c$. (Give your smallest $c$. It is conjectured that any $c>1/e$ works.)
:::

::: {.problem #prob-mit18226f22-6-q8 origin="external" source="mit18226f22-6-q8"}
*Disjoint containment.* Let $\mathcal S$ and $\mathcal T$ each be a collection of subsets of $[n]$. Let $R\subseteq[n]$ be a random subset where each element is included independently (not necessarily with the same probability). Let $A$ be the event that $S\subseteq R$ for some $S\in\mathcal S$. Let $B$ be the event that $T\subseteq R$ for some $T\in\mathcal T$. Let $C$ denote the event there exist *disjoint* $S,T\subseteq R$ with $S\in\mathcal S$ and $T\in\mathcal T$. Prove that $\mathbb P(C)\le\mathbb P(A)\mathbb P(B)$.
:::
