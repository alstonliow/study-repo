::: {#exm-suffix-arrays-1 .example name="banana"}

For $T=banana$ the character ranks are $a=1$, $b=2$, $n=3$, so $r_1=(2,1,3,1,3,1)$. Round $k=1$ sorts the pairs $(2,1),(1,3),(3,1),(1,3),(3,1),(1,0)$ and gives $r_2=(3,2,4,2,4,1)$; round $k=2$ sorts $(3,4),(2,2),(4,4),(2,1),(4,0),(1,0)$ and gives $r_4=(4,3,6,2,5,1)$, all distinct. Hence

$$
\begin{aligned}
\mathrm{SA}&=(5,3,1,0,4,2),\\
\mathrm{LCP}&=(\,\cdot\,,1,3,0,0,2),
\end{aligned}
$$

for the sorted suffixes $a$, $ana$, $anana$, $banana$, $na$, $nana$.

:::

::: {#fig-suffix-arrays-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.62cm]
\node[lab,tick] at (0,1) {$k$}; \node[lab,tick] at (1,1) {$\mathrm{SA}[k]$}; \node[lab,tick] at (2.2,1) {LCP};
\node[lab,tick,anchor=west] at (3,1) {suffix};
\node[lab,tick] at (0,-0) {$0$}; \node[lab] at (1,-0) {$5$};  \node[lab,anchor=west] at (3,-0) {\texttt{a}};
\node[lab,tick] at (0,-1) {$1$}; \node[lab] at (1,-1) {$3$}; \node[lab] at (2.2,-1) {$1$}; \node[lab,anchor=west] at (3,-1) {\texttt{\textcolor{accent}{\textbf{a}}na}};
\node[lab,tick] at (0,-2) {$2$}; \node[lab] at (1,-2) {$1$}; \node[lab] at (2.2,-2) {$3$}; \node[lab,anchor=west] at (3,-2) {\texttt{\textcolor{accent}{\textbf{ana}}na}};
\node[lab,tick] at (0,-3) {$3$}; \node[lab] at (1,-3) {$0$}; \node[lab] at (2.2,-3) {$0$}; \node[lab,anchor=west] at (3,-3) {\texttt{banana}};
\node[lab,tick] at (0,-4) {$4$}; \node[lab] at (1,-4) {$4$}; \node[lab] at (2.2,-4) {$0$}; \node[lab,anchor=west] at (3,-4) {\texttt{na}};
\node[lab,tick] at (0,-5) {$5$}; \node[lab] at (1,-5) {$2$}; \node[lab] at (2.2,-5) {$2$}; \node[lab,anchor=west] at (3,-5) {\texttt{\textcolor{accent}{\textbf{na}}na}};
\end{tikzpicture}
\end{center}
```

The suffix array of $banana$ (@exm-suffix-arrays-1). Each LCP value is the length of the common prefix with the row above (bold); for example $ana$ and $anana$ share $ana$.

:::

::: {#exm-suffix-arrays-intervals .example name="Blocks and LCP intervals of abaab"}

*Problem:* For $T=abaab$, find the blocks of the patterns $ab$, $a$ and $abab$. Then list the calls of the LCP-interval procedure.

*Solution:*

1. The sorted suffixes are as follows.

| rank | SA | LCP | suffix |
|---|---|---|---|
| 0 | 2 | 0 | aab |
| 1 | 3 | 1 | ab |
| 2 | 0 | 2 | abaab |
| 3 | 4 | 0 | b |
| 4 | 1 | 1 | baab |

2. Binary search gives these blocks.

| P | lo | hi | count | first position |
|---|---|---|---|---|
| ab | 1 | 3 | 2 | 0 |
| a | 0 | 3 | 3 | 0 |
| abab | 3 | 3 | 0 | none |

3. The calls in order, starting with $\mathrm{Visit}(0,5,0)$. The word none means that the call reports nothing.

| block | $d$ | $m$ | substrings reported | times |
|---|---|---|---|---|
| [0,5) | 0 | 0 | none | |
| [0,3) | 0 | 1 | a | 3 |
| [0,1) | 1 | 3 | aa, aab | 1 |
| [1,3) | 1 | 2 | ab | 2 |
| [1,2) | 2 | 2 | none | |
| [2,3) | 2 | 5 | aba, abaa, abaab | 1 |
| [3,5) | 0 | 1 | b | 2 |
| [3,4) | 1 | 1 | none | |
| [4,5) | 1 | 4 | ba, baa, baab | 1 |

4. In all $1+2+1+3+1+3=11$ distinct substrings are reported. This agrees with $\binom{6}{2}-(1+2+0+1)=15-4=11$.

:::
