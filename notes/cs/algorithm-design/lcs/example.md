<!-- Added 2026-12-09: examples after CLRS 3e (Section 15.4, Figure 15.8) in our own words. -->

::: {#exm-lcs-abcbdab .example name="LCS of ABCBDAB and BDCABA" level="medium"}

*Problem:* Find a longest common subsequence of $A=\texttt{ABCBDAB}$ and $B=\texttt{BDCABA}$ with the relation of @exm-lcs, and show that it is not unique.

*Solution:*

1. Index from $0$: $A=\texttt{A B C B D A B}$ has $|A|=7$, $B=\texttt{B D C A B A}$ has $|B|=6$. The base cases are the row $i=7$ and the column $j=6$, all $0$.

2. Fill the rows from $i=6$ up to $i=0$, each from the right. Row $i=6$ ($A[6]=\texttt{B}$) is $x(6,j)=1$ for $j\le4$, where $\texttt{B}$ occurs at $B[0]$ and $B[4]$, and $x(6,5)=0$. Row $i=5$ ($A[5]=\texttt{A}$): $x(5,5)=1+x(6,6)=1$ (match $\texttt{A}=\texttt{A}$), $x(5,4)=\max\{x(6,4),x(5,5)\}=1$, $x(5,3)=1+x(6,4)=2$ (match), $x(5,2)=\max\{x(6,2),x(5,3)\}=2$, and so on.

3. Continuing in this way, the rows $x(i,0),\dots,x(i,6)$ are:

   | $i$ | $A[i]$ | $j=0$ | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|---|---|
   | 0 | A | 4 | 3 | 3 | 3 | 2 | 1 | 0 |
   | 1 | B | 4 | 3 | 3 | 2 | 2 | 1 | 0 |
   | 2 | C | 4 | 3 | 3 | 2 | 2 | 1 | 0 |
   | 3 | B | 4 | 3 | 2 | 2 | 2 | 1 | 0 |
   | 4 | D | 3 | 3 | 2 | 2 | 1 | 1 | 0 |
   | 5 | A | 2 | 2 | 2 | 2 | 1 | 1 | 0 |
   | 6 | B | 1 | 1 | 1 | 1 | 1 | 0 | 0 |
   | 7 | | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

   with $B$ indexed by $\texttt{B D C A B A}$ in the columns. The answer is $x(0,0)=4$.

4. Recover one subsequence from $(0,0)$. The characters differ ($\texttt{A}\ne\texttt{B}$), and $x(1,0)=4\ge x(0,1)=3$, so move to $(1,0)$. There $A[1]=B[0]=\texttt{B}$: take $\texttt{B}$ and move to $(2,1)$.

5. At $(2,1)$: $\texttt{C}\ne\texttt{D}$, and $x(3,1)=3\ge x(2,2)=3$, so move to $(3,1)$. There $\texttt{B}\ne\texttt{D}$ and $x(4,1)=3>x(3,2)=2$, so move to $(4,1)$, where $A[4]=B[1]=\texttt{D}$: take $\texttt{D}$, move to $(5,2)$.

6. At $(5,2)$: $\texttt{A}\ne\texttt{C}$ and $x(6,2)=1<x(5,3)=2$, so move to $(5,3)$, where $\texttt{A}=\texttt{A}$: take it, move to $(6,4)$. There $\texttt{B}=\texttt{B}$: take it. The result is $\texttt{BDAB}$, length $4=x(0,0)$.

7. The subsequence is not unique. At step 5, take the other neighbour in the tie $x(3,1)=x(2,2)=3$ and move to $(2,2)$, where $\texttt{C}=\texttt{C}$ is taken, giving $(3,3)$. There $\texttt{B}\ne\texttt{A}$ and $x(4,3)=x(3,4)=2$ is a second tie. Moving to $(3,4)$ takes $\texttt{B}$ and then (from $(4,5)$ through $(5,5)$) $\texttt{A}$, giving $\texttt{BCBA}$; moving to $(4,3)$ instead leads through $(5,3)$ and $(6,4)$ to $\texttt{BCAB}$.

8. All three, $\texttt{BDAB}$, $\texttt{BCBA}$ and $\texttt{BCAB}$, have length $4$ and are common subsequences; for example $\texttt{BCBA}$ occurs in $A$ at positions $1,2,3,5$ and in $B$ at positions $0,2,4,5$. No common subsequence is longer, because $x(0,0)=4$.

:::
