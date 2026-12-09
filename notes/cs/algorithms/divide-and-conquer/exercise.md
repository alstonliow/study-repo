::: {.problem #prob-mit6046s15-1-q2 origin="external" source="mit6046s15-1-q2"}
**Radio Frequency Assignment**

Prof. Wheeler at the Federal Communications Commission (FCC) has a huge pile of requests from radio stations in the Continental U.S. to transmit on radio frequency 88.1 FM. The FCC is happy to grant all the requests, provided that no two of the requesting locations are within Euclidean distance 1 of each other (distance 1 might mean, say, 20 miles). However, if any are within distance 1, Prof. Wheeler will get annoyed and reject the entire set of requests.

Suppose that each request for frequency 88.1 FM consists of some identifying information plus $(x,y)$ coordinates of the station location. Assume that no two requests have the same $x$ coordinate, and likewise no two have the same $y$ coordinate. The input includes two sorted lists, $L_x$ of the requests sorted by $x$ coordinate and $L_y$ of the requests sorted by $y$ coordinate.

(a) Suppose that the map is divided into a square grid, where each square has dimensions $\frac12\times\frac12$. Why must the FCC reject the set of requests if two requests are in, or on the boundary of, the same square?

(b) Design an efficient algorithm for the FCC to determine whether the pile of requests contains two that are within Euclidean distance 1 of each other; if so, the algorithm should also return an example pair. For full credit, your algorithm should run in $O(n\lg n)$ time, where $n$ is the number of requests.

*Hint:* Use divide-and-conquer, and use Part (a).

(c) Describe how to modify your solution for Part (b) to determine whether there are three requests, all within distance 1 of each other. For full credit, your algorithm should run in $O(n\lg n)$ time, where $n$ is the number of requests.
:::

::: {.problem #prob-clrs3e-4-q5 origin="external" source="clrs3e-4-q5"}
**Chip testing**

Professor Diogenes has $n$ supposedly identical integrated-circuit chips that in principle are capable of testing each other. The professor's test jig accommodates two chips at a time. When the jig is loaded, each chip tests the other and reports whether it is good or bad. A good chip always reports accurately whether the other chip is good or bad, but the professor cannot trust the answer of a bad chip. Thus, the four possible outcomes of a test are as follows:

| Chip $A$ says | Chip $B$ says | Conclusion |
|---|---|---|
| $B$ is good | $A$ is good | both are good, or both are bad |
| $B$ is good | $A$ is bad | at least one is bad |
| $B$ is bad | $A$ is good | at least one is bad |
| $B$ is bad | $A$ is bad | at least one is bad |

**a.** Show that if at least $n/2$ chips are bad, the professor cannot necessarily determine which chips are good using any strategy based on this kind of pairwise test. Assume that the bad chips can conspire to fool the professor.

**b.** Consider the problem of finding a single good chip from among $n$ chips, assuming that more than $n/2$ of the chips are good. Show that $\lfloor n/2\rfloor$ pairwise tests are sufficient to reduce the problem to one of nearly half the size.

**c.** Show that the good chips can be identified with $\Theta(n)$ pairwise tests, assuming that more than $n/2$ of the chips are good. Give and solve the recurrence that describes the number of tests.
:::

::: {.problem #prob-clrs3e-4-q6 origin="external" source="clrs3e-4-q6"}
**Monge arrays**

An $m\times n$ array $A$ of real numbers is a *Monge array* if for all $i$, $j$, $k$, and $l$ such that $1\le i<k\le m$ and $1\le j<l\le n$, we have
$$A[i,j]+A[k,l]\le A[i,l]+A[k,j]\,.$$
In other words, whenever we pick two rows and two columns of a Monge array and consider the four elements at the intersections of the rows and the columns, the sum of the upper-left and lower-right elements is less than or equal to the sum of the lower-left and upper-right elements. For example, the following array is Monge:
$$\begin{array}{rrrrr}
10&17&13&28&23\\
17&22&16&29&23\\
24&28&22&34&24\\
11&13&6&17&7\\
45&44&32&37&23\\
36&33&19&21&6\\
75&66&51&53&34
\end{array}$$

**a.** Prove that an array is Monge if and only if for all $i=1,2,\dots,m-1$ and $j=1,2,\dots,n-1$, we have
$$A[i,j]+A[i+1,j+1]\le A[i,j+1]+A[i+1,j]\,.$$
(*Hint:* For the "if" part, use induction separately on rows and columns.)

**b.** The following array is not Monge. Change one element in order to make it Monge. (*Hint:* Use part (a).)
$$\begin{array}{rrrr}
37&23&22&32\\
21&6&7&10\\
53&34&30&31\\
32&13&9&6\\
43&21&15&8
\end{array}$$

**c.** Let $f(i)$ be the index of the column containing the leftmost minimum element of row $i$. Prove that $f(1)\le f(2)\le\cdots\le f(m)$ for any $m\times n$ Monge array.

**d.** Here is a description of a divide-and-conquer algorithm that computes the leftmost minimum element in each row of an $m\times n$ Monge array $A$:

> Construct a submatrix $A'$ of $A$ consisting of the even-numbered rows of $A$. Recursively determine the leftmost minimum for each row of $A'$. Then compute the leftmost minimum in the odd-numbered rows of $A$.

Explain how to compute the leftmost minimum in the odd-numbered rows of $A$ (given that the leftmost minimum of the even-numbered rows is known) in $O(m+n)$ time.

**e.** Write the recurrence describing the running time of the algorithm described in part (d). Show that its solution is $O(m+n\log m)$.
:::
