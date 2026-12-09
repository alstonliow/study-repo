<!-- Migrated from 1058note exercises/chapters (CN end-of-chapter exercises). -->

::: {.problem #prob-sequences-11 origin="external" source="fit1058-cn-6.16-q11"}
**The Big-O Game**, on a sequence $(a_n)$ and function
$f:\mathbb{N}\to\mathbb{R}_0^+$, played by Oh-Yes and Oh-No:

1.  Oh-Yes chooses a constant $c\in\mathbb{R}^+$ and a positive integer
    threshold $N$.

2.  Oh-No chooses a positive integer $n\ge N$.

Oh-Yes wins if $a_n\le c f(n)$; Oh-No wins if $a_n>cf(n)$.

Example: $a_n=n^2$, $f(n)=n^{1.5}$. Oh-Yes chooses $c=100$, $N=4$; Oh-No
chooses $n=10^6$, and wins since $a_n=10^{12}>10^{11}=100\,(10^6)^{1.5}$.

(a) In this play, could Oh-No have possibly lost on their move?

(b) What could Oh-Yes have chosen in order to win, and why?

(c) Play the game with someone.

(d) In general, what relationship must hold between the sequence and
    function for Oh-Yes to have a winning strategy?

(e) Propose a sequence and function for which Oh-No has a winning
    strategy, and describe it.

(f) In general, how must they be related for Oh-No to have a winning
    strategy?
:::

::: {.problem #prob-sequences-12 origin="external" source="fit1058-cn-6.16-q12"}
Give the simplest big-O expression you can for each of the following.

(a) $1+4n+6n^2+4n^3+n^4$

(b) $\binom n2$

(c) $\binom n3$

(d) the sum of the first $n$ terms of an arithmetic series with first
    term 1 and common difference $d$

(e) $2^n+2^{n-1}+\cdots+2+1$

(f) $(n!)^{1/n}$

(g) $n^{1/n}$
:::

::: {.problem #prob-mit6042f10-7-q5 origin="external" source="mit6042f10-7-q5"}
For each of the following six pairs of functions $f$ and $g$ (parts (a) through (f)), state which of these order-of-growth relations hold (more than one may hold, or none may hold):

$f = o(g)$ $\quad f = O(g)$ $\quad f = \omega(g)$ $\quad f = \Omega(g)$ $\quad f = \Theta(g)$ $\quad f \sim g$

| | $f(n)$ | $g(n)$ |
|---|---|---|
| (a) | $\log_2 n$ | $\log_{10} n$ |
| (b) | $2^n$ | $10^n$ |
| (c) | $0$ | $17$ |
| (d) | $1 + \cos\left(\frac{\pi n}{2}\right)$ | $1 + \sin\left(\frac{\pi n}{2}\right)$ |
| (e) | $1.0000000001^n$ | $n^{10000000000}$ |

*Note (these notes):* The statement says six pairs but lists five, (a)–(e).
:::

::: {.problem #prob-mit6006s20-1-q1 origin="external" source="mit6006s20-1-q1"}
**Asymptotic behavior of functions**

For each of the following sets of five functions, order them so that if $f_a$ appears before $f_b$ in your sequence, then $f_a=O(f_b)$. If $f_a=O(f_b)$ and $f_b=O(f_a)$ (meaning $f_a$ and $f_b$ could appear in either order), indicate this by enclosing $f_a$ and $f_b$ in a set with curly braces. For example, if the functions are:
$$f_1=n,\qquad f_2=\sqrt n,\qquad f_3=n+\sqrt n,$$
the correct answers are $(f_2,\{f_1,f_3\})$ or $(f_2,\{f_3,f_1\})$.

**Note:** Recall that $a^{b^c}$ means $a^{(b^c)}$, not $(a^b)^c$, and that $\log$ means $\log_2$ unless a different base is specified explicitly. Stirling's approximation may help for comparing factorials.

| a) | b) | c) | d) |
|---|---|---|---|
| $f_1=\log(n^n)$ | $f_1=2^n$ | $f_1=n^n$ | $f_1=n^{n+4}+n!$ |
| $f_2=(\log n)^n$ | $f_2=6006^n$ | $f_2=\binom n{n-6}$ | $f_2=n^{7\sqrt n}$ |
| $f_3=\log(n^{6006})$ | $f_3=2^{6006^n}$ | $f_3=(6n)!$ | $f_3=4^{3n\log n}$ |
| $f_4=(\log n)^{6006}$ | $f_4=6006^{2^n}$ | $f_4=\binom n{n/6}$ | $f_4=7^{n^2}$ |
| $f_5=\log\log(6006n)$ | $f_5=6006^{n^2}$ | $f_5=n^6$ | $f_5=n^{12+1/n}$ |
:::

::: {.problem #prob-mit6046s15-1-q11 origin="external" source="mit6046s15-1-q11"}
**Asymptotic Growth**

Sort all the functions below in increasing order of asymptotic (big-$O$) growth. If some have the same asymptotic growth, then be sure to indicate that. As usual, $\lg$ means base 2.

1. $5n$
2. $4\lg n$
3. $4\lg\lg n$
4. $n^4$
5. $n^{1/2}\lg^4n$
6. $(\lg n)^{5\lg n}$
7. $n^{\lg n}$
8. $5^n$
9. $4^{n^4}$
10. $4^{4^n}$
11. $5^{5^n}$
12. $5^{5n}$
13. $n^{n^{1/5}}$
14. $n^{n/4}$
15. $(n/4)^{n/4}$

*Note (these notes):* This is Exercise 1-1 of the problem set (an exercise not handed in); it is numbered after the problems here.
:::

::: {.problem #prob-clrs3e-3-q1 origin="external" source="clrs3e-3-q1"}
**Asymptotic behavior of polynomials**

Let
$$p(n)=\sum_{i=0}^{d}a_in^i\,,$$
where $a_d>0$, be a degree-$d$ polynomial in $n$, and let $k$ be a constant. Use the definitions of the asymptotic notations to prove the following properties.

**a.** If $k\ge d$, then $p(n)=O(n^k)$.

**b.** If $k\le d$, then $p(n)=\Omega(n^k)$.

**c.** If $k=d$, then $p(n)=\Theta(n^k)$.

**d.** If $k>d$, then $p(n)=o(n^k)$.

**e.** If $k<d$, then $p(n)=\omega(n^k)$.
:::

::: {.problem #prob-clrs3e-3-q2 origin="external" source="clrs3e-3-q2"}
**Relative asymptotic growths**

Indicate, for each pair of expressions $(A,B)$ in the table below, whether $A$ is $O$, $o$, $\Omega$, $\omega$, or $\Theta$ of $B$. Assume that $k\ge1$, $\epsilon>0$, and $c>1$ are constants. Your answer should be in the form of the table with "yes" or "no" written in each box.

|    | $A$ | $B$ | $O$ | $o$ | $\Omega$ | $\omega$ | $\Theta$ |
|----|----------|----------|-----|-----|-----|-----|-----|
| a. | $\lg^kn$ | $n^\epsilon$ |   |   |   |   |   |
| b. | $n^k$ | $c^n$ |   |   |   |   |   |
| c. | $\sqrt n$ | $n^{\sin n}$ |   |   |   |   |   |
| d. | $2^n$ | $2^{n/2}$ |   |   |   |   |   |
| e. | $n^{\lg c}$ | $c^{\lg n}$ |   |   |   |   |   |
| f. | $\lg(n!)$ | $\lg(n^n)$ |   |   |   |   |   |
:::

::: {.problem #prob-clrs3e-3-q4 origin="external" source="clrs3e-3-q4"}
**Asymptotic notation properties**

Let $f(n)$ and $g(n)$ be asymptotically positive functions. Prove or disprove each of the following conjectures.

**a.** $f(n)=O(g(n))$ implies $g(n)=O(f(n))$.

**b.** $f(n)+g(n)=\Theta(\min(f(n),g(n)))$.

**c.** $f(n)=O(g(n))$ implies $\lg(f(n))=O(\lg(g(n)))$, where $\lg(g(n))\ge1$ and $f(n)\ge1$ for all sufficiently large $n$.

**d.** $f(n)=O(g(n))$ implies $2^{f(n)}=O\left(2^{g(n)}\right)$.

**e.** $f(n)=O((f(n))^2)$.

**f.** $f(n)=O(g(n))$ implies $g(n)=\Omega(f(n))$.

**g.** $f(n)=\Theta(f(n/2))$.

**h.** $f(n)+o(f(n))=\Theta(f(n))$.
:::

::: {.problem #prob-clrs3e-3-q5 origin="external" source="clrs3e-3-q5"}
**Variations on $O$ and $\Omega$**

Some authors define $\Omega$ in a slightly different way than we do; let's use $\overset{\infty}{\Omega}$ (read "omega infinity") for this alternative definition. We say that $f(n)=\overset{\infty}{\Omega}(g(n))$ if there exists a positive constant $c$ such that $f(n)\ge cg(n)\ge0$ for infinitely many integers $n$.

**a.** Show that for any two functions $f(n)$ and $g(n)$ that are asymptotically nonnegative, either $f(n)=O(g(n))$ or $f(n)=\overset{\infty}{\Omega}(g(n))$ or both, whereas this is not true if we use $\Omega$ in place of $\overset{\infty}{\Omega}$.

**b.** Describe the potential advantages and disadvantages of using $\overset{\infty}{\Omega}$ instead of $\Omega$ to characterize the running times of programs.

Some authors also define $O$ in a slightly different manner; let's use $O'$ for the alternative definition. We say that $f(n)=O'(g(n))$ if and only if $|f(n)|=O(g(n))$.

**c.** What happens to each direction of the "if and only if" in Theorem 3.1 if we substitute $O'$ for $O$ but still use $\Omega$?

Some authors define $\widetilde O$ (read "soft-oh") to mean $O$ with logarithmic factors ignored:
$$\widetilde O(g(n))=\{f(n):\text{there exist positive constants }c,k,\text{ and }n_0\text{ such that }0\le f(n)\le cg(n)\lg^k(n)\text{ for all }n\ge n_0\}\,.$$

**d.** Define $\widetilde\Omega$ and $\widetilde\Theta$ in a similar manner. Prove the corresponding analog to Theorem 3.1.
:::
