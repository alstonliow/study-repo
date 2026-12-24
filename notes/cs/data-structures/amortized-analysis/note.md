---
title: "Amortized Analysis"
sources: [mit6046-5, clrs3e-17]
requires: [cs/data-structures/dynamic-arrays]
aliases: [cs/algorithms/amortized-analysis, cs/algorithm-design/amortized-analysis]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 5, in our own wording; proofs written out in steps. Extends @def-amortized-cost. -->

An operation has amortized cost $\hat c$ if every sequence of operations, starting from an empty structure, costs at most the sum of the amortized costs (@def-amortized-cost). Four methods prove such bounds. We use two running examples: a dynamic table that doubles when full (@def-dynamic-array), and a binary counter.

::: {#exm-binary-counter .example name="Binary counter"}

A $k$-bit counter is incremented by flipping the trailing $1$s to $0$ and the next $0$ to $1$. One increment can flip all $k$ bits, but $n$ increments from $0$ flip $O(n)$ bits in total: bit $i$ flips once every $2^i$ increments, so the total is at most $\sum_in/2^i<2n$.

:::

```{=latex}
\begin{algorithm}
\caption{Increment a binary counter}
\begin{algorithmic}
\INPUT Bits $b_0,\dots,b_{k-1}$ ($b_0$ least significant)
\STATE $i\gets0$
\WHILE{$i<k$ and $b_i=1$}
    \STATE $b_i\gets0$; $i\gets i+1$ \COMMENT{reset the trailing $1$s}
\ENDWHILE
\IF{$i<k$}
    \STATE $b_i\gets1$
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#fig-amortized-analysis-2 .animation}
Eight increments of a 6-bit counter, from $0$ to $8$: the trailing $1$s are reset and the next $0$ is set, so the flips add up to less than twice the number of increments.
:::

::: {#fig-amortized-analysis-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.500,0.500);
\node[lab] at (0.250,0.250) {$0$};
\draw[cell frame] (0.500,0.000) rectangle (1.000,0.500);
\node[lab] at (0.750,0.250) {$0$};
\draw[cell frame] (1.000,0.000) rectangle (1.500,0.500);
\node[lab] at (1.250,0.250) {$0$};
\draw[cell frame] (1.500,0.000) rectangle (2.000,0.500);
\node[lab] at (1.750,0.250) {$0$};
\node[lab, anchor=east] at (-0.100,0.250) {0};
\draw[cell frame] (0.000,-0.620) rectangle (0.500,-0.120);
\node[lab] at (0.250,-0.370) {$0$};
\draw[cell frame] (0.500,-0.620) rectangle (1.000,-0.120);
\node[lab] at (0.750,-0.370) {$0$};
\draw[cell frame] (1.000,-0.620) rectangle (1.500,-0.120);
\node[lab] at (1.250,-0.370) {$0$};
\draw[hl cell] (1.500,-0.620) rectangle (2.000,-0.120);
\node[lab] at (1.750,-0.370) {$1$};
\node[lab, anchor=east] at (-0.100,-0.370) {1};
\node[lab,tick, anchor=west] at (2.15,-0.37) {1 flips};
\draw[cell frame] (0.000,-1.240) rectangle (0.500,-0.740);
\node[lab] at (0.250,-0.990) {$0$};
\draw[cell frame] (0.500,-1.240) rectangle (1.000,-0.740);
\node[lab] at (0.750,-0.990) {$0$};
\draw[hl cell] (1.000,-1.240) rectangle (1.500,-0.740);
\node[lab] at (1.250,-0.990) {$1$};
\draw[hl cell] (1.500,-1.240) rectangle (2.000,-0.740);
\node[lab] at (1.750,-0.990) {$0$};
\node[lab, anchor=east] at (-0.100,-0.990) {2};
\node[lab,tick, anchor=west] at (2.15,-0.99) {2 flips};
\draw[cell frame] (0.000,-1.860) rectangle (0.500,-1.360);
\node[lab] at (0.250,-1.610) {$0$};
\draw[cell frame] (0.500,-1.860) rectangle (1.000,-1.360);
\node[lab] at (0.750,-1.610) {$0$};
\draw[cell frame] (1.000,-1.860) rectangle (1.500,-1.360);
\node[lab] at (1.250,-1.610) {$1$};
\draw[hl cell] (1.500,-1.860) rectangle (2.000,-1.360);
\node[lab] at (1.750,-1.610) {$1$};
\node[lab, anchor=east] at (-0.100,-1.610) {3};
\node[lab,tick, anchor=west] at (2.15,-1.61) {1 flips};
\draw[cell frame] (0.000,-2.480) rectangle (0.500,-1.980);
\node[lab] at (0.250,-2.230) {$0$};
\draw[hl cell] (0.500,-2.480) rectangle (1.000,-1.980);
\node[lab] at (0.750,-2.230) {$1$};
\draw[hl cell] (1.000,-2.480) rectangle (1.500,-1.980);
\node[lab] at (1.250,-2.230) {$0$};
\draw[hl cell] (1.500,-2.480) rectangle (2.000,-1.980);
\node[lab] at (1.750,-2.230) {$0$};
\node[lab, anchor=east] at (-0.100,-2.230) {4};
\node[lab,tick, anchor=west] at (2.15,-2.23) {3 flips};
\draw[cell frame] (0.000,-3.100) rectangle (0.500,-2.600);
\node[lab] at (0.250,-2.850) {$0$};
\draw[cell frame] (0.500,-3.100) rectangle (1.000,-2.600);
\node[lab] at (0.750,-2.850) {$1$};
\draw[cell frame] (1.000,-3.100) rectangle (1.500,-2.600);
\node[lab] at (1.250,-2.850) {$0$};
\draw[hl cell] (1.500,-3.100) rectangle (2.000,-2.600);
\node[lab] at (1.750,-2.850) {$1$};
\node[lab, anchor=east] at (-0.100,-2.850) {5};
\node[lab,tick, anchor=west] at (2.15,-2.85) {1 flips};
\draw[cell frame] (0.000,-3.720) rectangle (0.500,-3.220);
\node[lab] at (0.250,-3.470) {$0$};
\draw[cell frame] (0.500,-3.720) rectangle (1.000,-3.220);
\node[lab] at (0.750,-3.470) {$1$};
\draw[hl cell] (1.000,-3.720) rectangle (1.500,-3.220);
\node[lab] at (1.250,-3.470) {$1$};
\draw[hl cell] (1.500,-3.720) rectangle (2.000,-3.220);
\node[lab] at (1.750,-3.470) {$0$};
\node[lab, anchor=east] at (-0.100,-3.470) {6};
\node[lab,tick, anchor=west] at (2.15,-3.47) {2 flips};
\draw[cell frame] (0.000,-4.340) rectangle (0.500,-3.840);
\node[lab] at (0.250,-4.090) {$0$};
\draw[cell frame] (0.500,-4.340) rectangle (1.000,-3.840);
\node[lab] at (0.750,-4.090) {$1$};
\draw[cell frame] (1.000,-4.340) rectangle (1.500,-3.840);
\node[lab] at (1.250,-4.090) {$1$};
\draw[hl cell] (1.500,-4.340) rectangle (2.000,-3.840);
\node[lab] at (1.750,-4.090) {$1$};
\node[lab, anchor=east] at (-0.100,-4.090) {7};
\node[lab,tick, anchor=west] at (2.15,-4.09) {1 flips};
\draw[hl cell] (0.000,-4.960) rectangle (0.500,-4.460);
\node[lab] at (0.250,-4.710) {$1$};
\draw[hl cell] (0.500,-4.960) rectangle (1.000,-4.460);
\node[lab] at (0.750,-4.710) {$0$};
\draw[hl cell] (1.000,-4.960) rectangle (1.500,-4.460);
\node[lab] at (1.250,-4.710) {$0$};
\draw[hl cell] (1.500,-4.960) rectangle (2.000,-4.460);
\node[lab] at (1.750,-4.710) {$0$};
\node[lab, anchor=east] at (-0.100,-4.710) {8};
\node[lab,tick, anchor=west] at (2.15,-4.71) {4 flips};
\end{tikzpicture}
\end{center}
```

A $4$-bit counter counting from $0$ to $8$; highlighted bits flip at each increment. The step to $8$ flips four bits, but the eight increments flip $15<2\cdot8$ bits in total.

:::

The last sentence is the *aggregate method*: bound the total cost of any $n$ operations and divide by $n$.

## The accounting method

::: {#def-accounting-method .definition name="Accounting method"}

Charge each operation an amortized cost $\hat c_i$. When $\hat c_i$ exceeds the actual cost $c_i$, store the difference as *credit* on parts of the structure; an operation may pay part of its actual cost from stored credit. If the stored credit never becomes negative, then $\sum_ic_i\le\sum_i\hat c_i$ for every sequence.

:::

For the counter, charge $2$ per increment: $1$ pays for setting a bit to $1$, and $1$ is stored on that bit. When a $1$ is later reset to $0$, its stored credit pays. Every $1$-bit carries one credit, so the credit is never negative, and increments cost $O(1)$ amortized.

A stack with a `multipop` operation is worked with all three methods in @exm-stack-multipop.

For the table, charge $3$ per insertion: $1$ for writing the item and $2$ stored on it. When a full table of size $m$ doubles, the $m/2$ items inserted since the last doubling have stored $m$ credits, enough to copy all $m$ items.

## The potential method

::: {#def-potential-method .definition name="Potential method"}

Choose a *potential function* $\Phi$ from states of the structure to real numbers with $\Phi\ge\Phi_0$, the potential of the empty structure. The amortized cost of an operation that takes the state from $D_{i-1}$ to $D_i$ at actual cost $c_i$ is
$$\hat c_i=c_i+\Phi(D_i)-\Phi(D_{i-1}).$$

:::

::: {#thm-potential-method .theorem name="Potential method"}

For every sequence of $n$ operations, $\sum_{i=1}^nc_i\le\sum_{i=1}^n\hat c_i$.

:::

::: {.proof}

1. Summing the definition, the potential terms telescope: $\sum_i\hat c_i=\sum_ic_i+\Phi(D_n)-\Phi(D_0)$.

2. Since $\Phi(D_n)\ge\Phi(D_0)$, the sum of the amortized costs is at least the sum of the actual costs.

:::

The potential is the credit of the accounting method, stored in the whole structure instead of on its parts. For the counter take $\Phi$ = number of $1$-bits: an increment that resets $t$ bits costs $t+1$ and changes $\Phi$ by $1-t$, so $\hat c=2$.

::: {#prp-table-doubling-halving .proposition name="Doubling and halving tables"}

Let a table of size $m$ holding $n$ items double when an insertion finds it full and halve when a deletion leaves it a quarter full. Start with an empty table of size $0$, whose first insertion makes a table of size $1$, and let storing, removing or copying one item cost $1$. With $\Phi=|2n-m|$ every insertion and deletion costs at most $3$ amortized.

:::

::: {.proof}

1. *No resize.* The actual cost is $1$, and $n$ changes by $1$, so $\Phi$ changes by at most $2$: at most $3$ in all.

2. *Doubling.* Before the insertion $n=m\ge1$, so $\Phi=m$. Copying $m$ items and storing the new one costs $m+1$. Afterwards $m+1$ items are in a table of size $2m$, so $\Phi=2$. The amortized cost is $(m+1)+(2-m)=3$. The first insertion of all costs $1$ and raises $\Phi$ from $0$ to $1$.

3. *Halving.* After every operation a table of size $m\ge2$ holds more than $m/4$ items, since otherwise it would have been halved. So a halving with $m\ge4$ happens when $n$ drops from $m/4+1$ to $m/4$. Before it $\Phi=m/2-2$. Removing one item and copying $m/4$ costs $m/4+1$. Afterwards $m/4$ items are in a table of size $m/2$, so $\Phi=0$. The amortized cost is
$$\Bigl(\frac m4+1\Bigr)-\Bigl(\frac m2-2\Bigr)=3-\frac m4\le2.$$

4. For $m=2$ the last item is removed, nothing is copied, and $\Phi$ goes from $0$ to $1$: the amortized cost is $2$.

:::

```{=latex}
\begin{algorithm}
\caption{Table insert and delete with doubling and halving}
\begin{algorithmic}
\STATE \textbf{insert}$(x)$:
\IF{$n=m$}
    \STATE copy the $n$ items into a new table of size $\max\{1,2m\}$
\ENDIF
\STATE store $x$; $n\gets n+1$
\STATE \textbf{delete}$()$:
\STATE remove an item; $n\gets n-1$
\IF{$m>1$ and $n\le m/4$}
    \STATE copy the $n$ items into a new table of size $m/2$
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#fig-amortized-analysis-3 .animation}
A table of size 4 grows to 8 when an insertion finds it full, and shrinks back to 4 when a deletion leaves it a quarter full.
:::

## The charging method

Another view is to *charge* the cost of an expensive operation to earlier cheap operations, and to show that no operation is charged more than a constant number of times. For the table, a doubling to size $2m$ is charged to the $m/2$ insertions since the previous resize, each paying $O(1)$, and these insertions are never charged again. Amortization is how the bounds for union-find (@sec-cs-data-structures-union-find) and dynamic arrays (@sec-cs-data-structures-dynamic-arrays) are proved.
