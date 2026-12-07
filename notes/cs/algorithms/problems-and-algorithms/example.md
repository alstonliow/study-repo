<!-- Example moved from note.md (MIT 6.006 Lecture 1 and Recitation 1, own wording). -->

::: {#exm-birthday-matching .example name="Birthday matching"}

*Problem:* given $n$ students with their birthdays (fine enough that $n$ may exceed the number of possible days), return a pair with the same birthday, or report that there is none.

*Algorithm:* keep a record, initially empty. For $k=1,\dots,n$, look up the birthday of student $k$ in the record; if it is there, return that pair; otherwise add student $k$ to the record. If the loop ends, return "none".

*Correctness*, by induction on $k$: claim that if the first $k$ students contain a matching pair, the algorithm returns a pair before it looks at student $k+1$.

1. For $k=0$ there is no pair, so the claim holds.

2. Assume the claim for $k$. If the first $k$ students contain a pair, a pair was already returned. Otherwise any pair among the first $k+1$ students contains student $k+1$, and the algorithm compares student $k+1$ with every recorded student, so it finds the pair.

3. A pair that is returned is correct, since it is only returned after a match is seen. With $k=n$, the algorithm returns a pair if and only if one exists.

*Running time:* if the record is a plain array that is searched from the start, step $k$ takes $\Theta(k)$ time and the total is $\sum_{k=1}^n\Theta(k)=\Theta(n^2)$. A better data structure for the record (a hash table, @sec-cs-data-structures-hashing) brings this down to $O(n)$ expected time.

:::

```{=latex}
\begin{algorithm}
\caption{Birthday matching}
\begin{algorithmic}
\INPUT Students $1,\dots,n$ with birthdays $b_1,\dots,b_n$
\OUTPUT A pair with the same birthday, or "none"
\STATE $R\gets$ empty record
\FOR{$k=1$ to $n$}
    \IF{some student $j$ in $R$ has $b_j=b_k$}
        \RETURN $(j,k)$
    \ENDIF
    \STATE add student $k$ to $R$
\ENDFOR
\RETURN "none"
\end{algorithmic}
\end{algorithm}
```

::: {#fig-problems-and-algorithms-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab,anchor=west] at (0.00,0.00) {$k=1$: Ann, 3/4};
\node[lab,tick,anchor=west] at (3.60,0.00) {record:};
\node[lab,anchor=west] at (0.00,-0.85) {$k=2$: Bo, 7/9};
\node[lab,tick,anchor=west] at (3.60,-0.85) {record:};
\node[box] at (5.50,-0.85) {Ann};
\node[lab,anchor=west] at (0.00,-1.70) {$k=3$: Cy, 1/1};
\node[lab,tick,anchor=west] at (3.60,-1.70) {record:};
\node[box] at (5.50,-1.70) {Ann};
\node[box] at (6.80,-1.70) {Bo};
\node[lab,anchor=west] at (0.00,-2.55) {$k=4$: Di, 11/2};
\node[lab,tick,anchor=west] at (3.60,-2.55) {record:};
\node[box] at (5.50,-2.55) {Ann};
\node[box] at (6.80,-2.55) {Bo};
\node[box] at (8.10,-2.55) {Cy};
\node[lab,anchor=west] at (0.00,-3.40) {$k=5$: Ed, 7/9};
\node[lab,tick,anchor=west] at (3.60,-3.40) {record:};
\node[box] at (5.50,-3.40) {Ann};
\node[hl box] at (6.80,-3.40) {Bo};
\node[box] at (8.10,-3.40) {Cy};
\node[box] at (9.40,-3.40) {Di};
\node[lab,anchor=west] at (0.00,-4.30) {Ed's birthday $7/9$ is in the record (Bo): return (Bo, Ed).};
\end{tikzpicture}
\end{center}
```

Birthday matching on five students. Each student is looked up in the record of the students before them and then added. The first four birthdays are all different; Ed's matches Bo's (highlighted), and the pair is returned. With the record searched from the start, step $k$ costs $\Theta(k)$.

:::
