<!-- Draft solutions (status="draft") written by Claude with the FIT1058 sample
     solutions as a reference; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-counting-04"}
(a) Swanston is three streets east of William, and La Trobe is four streets
    north of Flinders. A route that always moves away from the start is a
    sequence of $3$ moves west (W) and $4$ moves north (N) in some order. It
    is fixed by choosing which $3$ of the $7$ moves are W:
    $$\binom73 = \frac{7\cdot6\cdot5}{3!} = 35.$$

(b) Russell is the next street east of Swanston, and Flinders is the
    southernmost street. So the first move must be N or W, and since we
    never turn back, every move is N or W. Each of the $4$ moves is a free
    choice, so there are $2^4 = 16$ routes.

    | destination | moves | routes |
    |---|---|---|
    | Swanston / La Trobe | 4N | $\binom40 = 1$ |
    | Elizabeth / Lonsdale | 3N, 1W | $\binom41 = 4$ |
    | Queen / Bourke | 2N, 2W | $\binom42 = 6$ |
    | William / Collins | 1N, 3W | $\binom43 = 4$ |
    | King / Flinders | 4W | $\binom44 = 1$ |

    The numbers are row $4$ of Pascal's triangle, and they add up to $2^4$:
    $$\sum_{k=0}^4\binom4k = 2^4.$$

(c) From Flinders/Spencer to La Trobe/Spring is $8$ blocks east and $4$
    north, $12$ moves in all:
    $$\binom{12}4 = \frac{12\cdot11\cdot10\cdot9}{4!} = 495.$$
:::

::: {.solution for="prob-counting-08"}
An $n$-digit number has no leading $0$. Choosing the *set* (or multiset) of
digits fixes the number, because the order is forced.

(a) Strictly ascending: $0$ cannot occur, because it would have to come first.
    Choose $n$ distinct digits from $\{1,\dots,9\}$:
    $$\binom9n.$$

(b) Strictly descending: choose $n$ distinct digits from $\{0,\dots,9\}$.
    A $0$ can only come last, so the leading digit is nonzero whenever
    $n\ge2$:
    $$\binom{10}n\quad (n\ge 2),$$
    and $9$ when $n = 1$ (the number $0$ is not positive).

(c) Nondecreasing: again $0$ cannot occur. Choose a multiset of size $n$
    from $9$ digits (stars and bars):
    $$\binom{n+8}{n}.$$

(d) Nonincreasing: choose a multiset of size $n$ from $10$ digits, and exclude
    the all-zero string:
    $$\binom{n+9}{n} - 1.$$
:::

::: {.solution for="prob-counting-09"}
(a) $\binom{52}5 = 2{,}598{,}960$.

(b) A straight flush is fixed by its suit and its lowest card, which can be
    any of $A,2,\dots,10$:
    $$4\cdot10 = 40.$$

(c) Choose the rank of the four ($13$ ways) and then any one of the other
    $48$ cards: $13\cdot48 = 624$.

(d) Choose the rank of the three and of the two ($13\cdot12$ ordered ways),
    then their suits:
    $$13\cdot12\cdot\binom43\binom42 = 13\cdot12\cdot4\cdot6 = 3{,}744.$$

(e) All same suit: $4\binom{13}5 = 5{,}148$. Remove the $40$ straight
    flushes: $5{,}108$.

(f) Five consecutive ranks ($10$ ways), each card in any suit: $10\cdot4^5 = 10{,}240$.
    Remove the straight flushes: $10{,}200$.

(g) Choose the rank of the three ($13$) and its suits ($\binom43 = 4$). Choose
    the other two ranks from the remaining $12$ ($\binom{12}2 = 66$), and a
    suit for each ($4^2$):
    $$13\cdot4\cdot66\cdot16 = 54{,}912.$$

(h) Choose the two pair ranks ($\binom{13}2 = 78$), their suits
    ($\binom42^2 = 36$), and the fifth card from the other $11$ ranks
    ($11\cdot4$):
    $$78\cdot36\cdot44 = 123{,}552.$$

(i) Choose the pair rank ($13$) and its suits ($6$). Choose the three other
    ranks ($\binom{12}3 = 220$) and their suits ($4^3$):
    $$13\cdot6\cdot220\cdot64 = 1{,}098{,}240.$$

(j) Everything else:
    $$2{,}598{,}960 - 40 - 624 - 3{,}744 - 5{,}108 - 10{,}200 - 54{,}912 - 123{,}552 - 1{,}098{,}240 = 1{,}302{,}540.$$

    As a check, count directly: $5$ different ranks that are not consecutive,
    $\binom{13}5 - 10 = 1{,}277$, with suits not all equal, $4^5 - 4 = 1{,}020$.
    The product is $1{,}277\cdot1{,}020 = 1{,}302{,}540$.
:::

::: {.solution for="prob-cs70-10-q1"}
<!-- TODO: solution -->
:::

<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-cs70hw-6-q5" status="draft"}
(a) A path is a sequence of $8$ moves, $4$ right and $4$ up; choose the positions of the up moves: $\binom84=70$.

(b) Count the bad paths, those that visit some point with $y=x+1$. Reflect the part of a bad path after its first such point across the line $y=x+1$ (swap right and up moves). This is a bijection from bad paths to all paths from $(0,0)$ to $(3,5)$, of which there are $\binom83=56$. So the good paths number $70-56=14$ (the Catalan number $\frac1{5}\binom84$).

(c) A sequence of $4$ "(" and $4$ ")" is matched exactly when every prefix has at least as many "(" as ")". Reading "(" as a right move and ")" as an up move, matched sequences are the paths of (b). There are $70$ sequences in all, so $70-14=56$ are mismatched.
:::

::: {.solution for="prob-cs70hw-7-q3" status="draft"}
(a) $\binom{2n}n$: choose which $n$ of the $2n$ moves go up.

(b) $\binom{2n}{n-1}$: $2n$ moves, of which $n-1$ go right.

(c)

i. A path is bad if it visits a point with $y=x+1$. Swap right and up moves after its first such point $(i,i+1)$: the remaining part had $n-i$ right and $n-i-1$ up moves, so the new path ends at $(i+n-i-1,\,i+1+n-i)=(n-1,n+1)$. Every path to $(n-1,n+1)$ crosses the line $y=x+1$, and swapping after its first visit gives back a bad path to $(n,n)$. So bad paths are in bijection with the paths of (b), and the number of legal paths is
$$\binom{2n}n-\binom{2n}{n-1}=\frac1{n+1}\binom{2n}n.$$

ii. Let $(i,i)$ be the last diagonal point before $(n,n)$, $0\le i<n$. The part up to $(i,i)$ is any $i$-legal path: $F_i$ choices. After it the path must step right to $(i+1,i)$, stay strictly below the diagonal, and step up into $(n,n)$ at the end; the middle part is a legal path in the maze shifted by $(i+1,i)$ of side $n-i-1$: $F_{n-i-1}$ choices. Summing over $i$,
$$F_n=\sum_{i=0}^{n-1}F_iF_{n-1-i},\qquad F_0=1.$$

iii. Read the question as asking for the number $T_n$ of binary trees with $n$ nodes in the sense of the definition, where trees are compared by their left and right subtrees (and $T_0=1$ for the empty tree). Removing the root leaves a left subtree with $i$ nodes and a right subtree with $n-1-i$ nodes, chosen independently:
$$T_n=\sum_{i=0}^{n-1}T_iT_{n-1-i}.$$
It is the same recursion with the same start as in (ii), so $T_n=F_n=\frac1{n+1}\binom{2n}n$, the Catalan numbers.
:::

::: {.solution for="prob-mit6042f10-9-q3" status="draft"}
(a) Choose the rank of the pair ($13$), its two suits ($\binom42$), three other distinct ranks ($\binom{12}3$) and a suit for each ($4^3$): $13\cdot6\cdot220\cdot64=1\,098\,240$.

(b) $k+1$ variables summing to $n$: by stars and bars (@thm-stars-and-bars), $\binom{n+k}k$.

(c) Add a slack variable $x_{k+1}=n-\sum x_i\ge0$: now $k+2$ variables sum to $n$, giving $\binom{n+k+1}{k+1}$.

(d) Each of the $\binom n2$ possible edges is present or not: $2^{\binom n2}$, for labelled vertices.

(e) Each of the $n^2$ ordered pairs (including loops) is an edge or not: $2^{n^2}$.

(f) Each of the $\binom n2$ pairs gets one of two directions: $2^{\binom n2}$.

(g) An acyclic tournament is the order relation of a linear ordering of the vertices (its topological sort is unique, @thm-topological-sort), and every linear order gives one: $n!$.

(h) Inclusion–exclusion: $350+140+100-70-50-20+10=460$.

(i) Arrange the $n$ books and $k-1$ shelf dividers in a row, the dividers being identical: $\frac{(n+k-1)!}{(k-1)!}$.

(j) Order the books ($n!$) and cut the sequence into $k$ non-empty consecutive parts by choosing $k-1$ of the $n-1$ gaps: $n!\binom{n-1}{k-1}$.
:::

::: {.solution for="prob-mit6042f10-9-q4" status="draft"}
Count the length-$n$ sequences of $0$s, $1$s and exactly one $*$ in two ways.

1. Choose the position of the $*$ ($n$ ways) and fill the other $n-1$ positions with $0$s and $1$s ($2^{n-1}$ ways): $n2^{n-1}$.

2. Let $k$ be the number of positions that are not $0$ (the $1$s and the $*$), $1\le k\le n$. Choose these positions ($\binom nk$) and which of them holds the $*$ ($k$): $\sum_{k=1}^nk\binom nk$.

Both count the same set, so they are equal.
:::

::: {.solution for="prob-mit6042f10-9-q5" status="draft"}
There are $\binom{2n}n$ committees of size $n$. Swapping the roles of the parties (fix a pairing of Democrats with Republicans and exchange paired members) is a bijection between committees with more Democrats and committees with more Republicans, so these two kinds are equally many.

- If $n$ is odd, there are no ties, and the answer is $\frac12\binom{2n}n$.
- If $n$ is even, the ties have $\frac n2$ of each party: $\binom n{n/2}^2$ committees. The answer is $\frac12\Bigl(\binom{2n}n-\binom n{n/2}^2\Bigr)$.
:::

::: {.solution for="prob-mit6041f10-3-q5" status="draft"}
Count the ways to choose, from $n$ people, a committee together with a chair and a different vice-chair, both members of the committee.

1. First the committee: for size $k$ there are $\binom nk$ committees and then $k(k-1)$ ways to pick chair and vice-chair. Summing over $k$ gives the left side ($k\ge2$ is needed for two officers).

2. First the officers: $n$ choices of chair, $n-1$ of vice-chair, and each of the other $n-2$ people is in the committee or not, $2^{n-2}$ ways. This gives the right side.

3. Both count the same set, so they are equal.
:::

::: {.solution for="prob-mit1805s22-1-q1" status="draft"}
All $\binom{52}6=20{,}358{,}520$ hands are equally likely; count each type by the product rule.

1. *Two-pair.* Choose the two paired ranks, $\binom{13}2$; their suits, $\binom42^2$; the two other ranks from the remaining $11$, $\binom{11}2$; and a suit for each, $4^2$. That is $78\cdot36\cdot55\cdot16=2{,}471{,}040$ hands, probability $\approx0.1214$.

2. *Three-of-a-kind.* Choose the rank of the triple, $13$; its suits, $\binom43$; three other ranks from $12$, $\binom{12}3$; their suits, $4^3$. That is $13\cdot4\cdot220\cdot64=732{,}160$ hands, probability $\approx0.0360$.

3. Two-pair is more than three times as probable.
:::

::: {.solution for="prob-mit18212ps-1-q19" status="draft"}
<!-- TODO: solution -->
:::
