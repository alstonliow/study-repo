<!-- MIT 6.042J (MCS, 2015-05-18 edition) chapter 15 problems, statements verbatim (owner approval 2026-11-30).
     Source key mcs-15-q<n> = MCS Problem 15.<n>. The book's "Exam Problems" (15.12, 15.13, 15.20-15.23) are not included. -->

::: {.problem #prob-mcs-15-q1 origin="external" source="mcs-15-q1"}
The notation $[x^n]F(x)$ refers to the coefficient of $x^n$ in the generating function $F(x)$. Indicate all the expressions below that equal $[x^n]4xG(x)$ (most of them do).

$$
\begin{array}{lll}
4[x^n]xG(x) & 4x[x^n]G(x) & [x^{n-1}]4G(x) \\[4pt]
([x^n]4x)\cdot[x^n]G(x) & ([x]4x)\cdot[x^n]xG(x) & [x^{n+1}]4x^2G(x)
\end{array}
$$
:::

::: {.problem #prob-mcs-15-q2 origin="external" source="mcs-15-q2"}
What is the coefficient of $x^n$ in the generating function

$$
\frac{1+x}{(1-x)^2}\quad ?
$$
:::

::: {.problem #prob-mcs-15-q3 origin="external" source="mcs-15-q3"}
You would like to buy a bouquet of flowers. You find an online service that will make bouquets of **lilies**, **roses** and **tulips**, subject to the following constraints:

- there must be at most 1 lily,
- there must be an odd number of tulips,
- there must be at least two roses.

Example: A bouquet of no lilies, 3 tulips, and 5 roses satisfies the constraints.

Express $B(x)$, the generating function for the number of ways to select a bouquet of $n$ flowers, as a quotient of polynomials (or products of polynomials). You do not need to simplify this expression.
:::

::: {.problem #prob-mcs-15-q4 origin="external" source="mcs-15-q4"}
Write a formula for the generating function whose successive coefficients are given by the sequence:

**(a)** 0, 0, 1, 1, 1,...

**(b)** 1, 1, 0, 0, 0,...

**(c)** 1, 0, 1, 0, 1, 0, 1,...

**(d)** 1, 4, 6, 4, 1, 0, 0, 0,...

**(e)** 1, 2, 3, 4, 5,...

**(f)** 1, 4, 9, 16, 25,...

**(g)** 1, 1, 1/2, 1/6, 1/24, 1/120,...
:::

::: {.problem #prob-mcs-15-q5 origin="external" source="mcs-15-q5"}
Let $A(x)=\sum_{n=0}^{\infty}a_nx^n$. Then it's easy to check that

$$
a_n=\frac{A^{(n)}(0)}{n!},
$$

where $A^{(n)}$ is the $n$th derivative of $A$. Use this fact (which you may assume) instead of the Convolution Counting Principle 15.2.3, to prove that

$$
\frac{1}{(1-x)^k}=\sum_{n=0}^{\infty}\binom{n+k-1}{k-1}x^n.
$$

So if we didn't already know the Bookkeeper Rule from Section 14.6, we could have proved it from this calculation and the Convolution Rule for generating functions.
:::

::: {.problem #prob-mcs-15-q6 origin="external" source="mcs-15-q6"}
**(a)** Let

$$
S(x)::=\frac{x^2+x}{(1-x)^3}.
$$

What is the coefficient of $x^n$ in the generating function series for $S(x)$?

**(b)** Explain why $S(x)/(1-x)$ is the generating function for the sums of squares. That is, the coefficient of $x^n$ in the series for $S(x)/(1-x)$ is $\sum_{k=1}^{n}k^2$.

**(c)** Use the previous parts to prove that

$$
\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}.
$$
:::

::: {.problem #prob-mcs-15-q7 origin="external" source="mcs-15-q7"}
We will use generating functions to determine how many ways there are to use pennies, nickels, dimes, quarters, and half-dollars to give $n$ cents change.

**(a)** Write the generating function $P(x)$ for for the number of ways to use only pennies to make $n$ cents.

**(b)** Write the generating function $N(x)$ for the number of ways to use only nickels to make $n$ cents.

**(c)** Write the generating function for the number of ways to use only nickels and pennies to change $n$ cents.

**(d)** Write the generating function for the number of ways to use pennies, nickels, dimes, quarters, and half-dollars to give $n$ cents change.

**(e)** Explain how to use this function to find out how many ways are there to change 50 cents; you do *not* have to provide the answer or actually carry out the process.
:::

::: {.problem #prob-mcs-15-q8 origin="external" source="mcs-15-q8"}
The answer derived by generating functions for the "absurd" counting problem in Section 15.2.6 is not impossibly complicated at all. Describe a direct simple counting argument to derive this answer without using generating functions.

*Note (these notes):* the "absurd" problem of MCS Section 15.2.6 counts the ways to fill a bag with $n$ fruits when the number of apples is even, the number of bananas is a multiple of 5, there are at most 4 oranges, and there is at most 1 pear; its generating function simplifies to $1/(1-x)^2$, so the answer is $n+1$.
:::

::: {.problem #prob-mcs-15-q9 origin="external" source="mcs-15-q9"}
We are interested in generating functions for the number of different ways to compose a bag of $n$ donuts subject to various restrictions. For each of the restrictions in parts (a)-(e) below, find a closed form for the corresponding generating function.

**(a)** All the donuts are chocolate and there are at least 3.

**(b)** All the donuts are glazed and there are at most 2.

**(c)** All the donuts are coconut and there are exactly 2 or there are none.

**(d)** All the donuts are plain and their number is a multiple of 4.

**(e)** The donuts must be chocolate, glazed, coconut, or plain with the numbers of each flavor subject to the constraints above.

**(f)** Now find a closed form for the number of ways to select $n$ donuts subject to the above constraints.
:::

::: {.problem #prob-mcs-15-q10 origin="external" source="mcs-15-q10"}
Miss McGillicuddy never goes outside without a collection of pets. In particular:

- She brings a positive number of songbirds, which always come in pairs.
- She may or may not bring her alligator, Freddy.
- She brings at least 2 cats.
- She brings two or more chihuahuas and labradors leashed together in a line.

Let $P_n$ denote the number of different collections of $n$ pets that can accompany her, where we regard chihuahuas and labradors leashed in different orders as different collections.

For example, $P_6=4$ since there are 4 possible collections of 6 pets:

- 2 songbirds, 2 cats, 2 chihuahuas leashed in line
- 2 songbirds, 2 cats, 2 labradors leashed in line
- 2 songbirds, 2 cats, a labrador leashed behind a chihuahua
- 2 songbirds, 2 cats, a chihuahua leashed behind a labrador

**(a)** Let

$$
P(x)::=P_0+P_1x+P_2x^2+P_3x^3+\cdots
$$

be the generating function for the number of Miss McGillicuddy's pet collections. Verify that

$$
P(x)=\frac{4x^6}{(1-x)^2(1-2x)}.
$$

**(b)** Find a closed form expression for $P_n$.
:::

::: {.problem #prob-mcs-15-q11 origin="external" source="mcs-15-q11"}
Every day in the life of Dangerous Dan is a disaster filled with *mishaps.*

- Dan may or may not *spill* his breakfast cereal on his computer keyboard.
- Dan *blurts* something foolish an even number of times.
- Dan *breaks* a sequence of two or more dinnerware items (where each item is either a bowl or a plate or a cup.)

Let $T_n$ be the number of different combinations of $n$ mishaps that Dan can suffer in one day (where we regard different sequences of *breaks* as different combinations). For example, $T_0=T_1=0$, since there are always two or more breaks. On the other hand, $T_3=36$; the reasoning is that there can be three breaks (which can happen in $3^3=27$ different combinations), or a spill and two breaks (which can happen in $3^2=9$ different combinations).

**(a)** Express the generating function

$$
T(x)::=T_0+T_1x+T_2x^2+T_3x^3+\cdots
$$

as a quotient of polynomials and **explain your derivation**.

**(b)** $T(x)$ can be written in the form

$$
T(x)=\frac{9x}{2}\left(\frac{1}{1-3x}-\frac{1}{1-x}\right).
$$

Using this fact, show that for $n\ge2$,

$$
T_n=\frac{3^{n+1}-9}{2}.
$$
:::

::: {.problem #prob-mcs-15-q14 origin="external" source="mcs-15-q14"}
Let $b$, $c$, $a_0$, $a_1$, $a_2$,... be real numbers such that

$$
a_n=b(a_{n-1})+c
$$

for $n\ge1$.

Let $G(x)$ be the generating function for this sequence.

**(a)** Express the coefficient of $x^n$ for $n\ge1$ in the series expansion of $bxG(x)$ in terms of $b$ and $a_i$ for suitable $i$.

**(b)** What is the coefficient of $x^n$ for $n\ge1$ in the series expansion of $cx/(1-x)$?

**(c)** Use the previous results to Exhibit a very simple expression for $G(x)-bxG(x)-cx/(1-x)$.

**(d)** Using the method of partial fractions, we can find real numbers $d$ and $e$ such that

$$
G(x)=d/L(x)+e/M(x).
$$

What are $L(x)$ and $M(x)$?
:::

::: {.problem #prob-mcs-15-q15 origin="external" source="mcs-15-q15"}
The famous mathematician, Fibonacci, has decided to start a rabbit farm to fill up his time while he's not making new sequences to torment future college students. Fibonacci starts his farm on month zero (being a mathematician), and at the start of month one he receives his first pair of rabbits. Each pair of rabbits takes a month to mature, and after that breeds to produce one new pair of rabbits each month. Fibonacci decides that in order never to run out of rabbits or money, every time a batch of new rabbits is born, he'll sell a number of newborn pairs equal to the total number of pairs he had three months earlier. Fibonacci is convinced that this way he'll never run out of stock.

**(a)** Define the number, $r_n$, of pairs of rabbits Fibonacci has in month $n$, using a recurrence relation. That is, define $r_n$ in terms of various $r_i$ where $i<n$.

**(b)** Let $R(x)$ be the generating function for rabbit pairs,

$$
R(x)::=r_0+r_1x+r_2x^2+\cdots
$$

Express $R(x)$ as a quotient of polynomials.

**(c)** Find a partial fraction decomposition of the generating function $R(x)$.

**(d)** Finally, use the partial fraction decomposition to come up with a closed form expression for the number of pairs of rabbits Fibonacci has on his farm on month $n$.
:::

::: {.problem #prob-mcs-15-q16 origin="external" source="mcs-15-q16"}
Less well-known than the Towers of Hanoi —but no less fascinating —are the Towers of Sheboygan. As in Hanoi, the puzzle in Sheboygan involves 3 posts and $n$ rings of different sizes. The rings are placed on post #1 in order of size with the smallest ring on top and largest on bottom.

The objective is to transfer all $n$ rings to post #2 via a sequence of moves. As in the Hanoi version, a move consists of removing the top ring from one post and dropping it onto another post with the restriction that a larger ring can never lie above a smaller ring. But unlike Hanoi, a local ordinance requires that **a ring can only be moved from post #1 to post #2, from post #2 to post #3, or from post #3 to post #1.** Thus, for example, moving a ring directly from post #1 to post #3 is not permitted.

**(a)** One procedure that solves the Sheboygan puzzle is defined recursively: to move an initial stack of $n$ rings to the next post, move the top stack of $n-1$ rings to the furthest post by moving it to the next post two times, then move the big, $n$th ring to the next post, and finally move the top stack another two times to land on top of the big ring. Let $s_n$ be the number of moves that this procedure uses. Write a simple linear recurrence for $s_n$.

**(b)** Let $S(x)$ be the generating function for the sequence $\langle s_0,s_1,s_2,\dots\rangle$. Carefully show that

$$
S(x)=\frac{x}{(1-x)(1-4x)}.
$$

**(c)** Give a simple formula for $s_n$.

**(d)** A better (indeed optimal, but we won't prove this) procedure to solve the Towers of Sheboygan puzzle can be defined in terms of two mutually recursive procedures, procedure $P_1(n)$ for moving a stack of $n$ rings 1 pole forward, and $P_2(n)$ for moving a stack of $n$ rings 2 poles forward. This is trivial for $n=0$. For $n>0$, define:

$P_1(n)$: Apply $P_2(n-1)$ to move the top $n-1$ rings two poles forward to the third pole. Then move the remaining big ring once to land on the second pole. Then apply $P_2(n-1)$ again to move the stack of $n-1$ rings two poles forward from the third pole to land on top of the big ring.

$P_2(n)$: Apply $P_2(n-1)$ to move the top $n-1$ rings two poles forward to land on the third pole. Then move the remaining big ring to the second pole. Then apply $P_1(n-1)$ to move the stack of $n-1$ rings one pole forward to land on the first pole. Now move the big ring 1 pole forward again to land on the third pole. Finally, apply $P_2(n-1)$ again to move the stack of $n-1$ rings two poles forward to land on the big ring.

Let $t_n$ be the number of moves needed to solve the Sheboygan puzzle using procedure $P_1(n)$. Show that

$$
t_n=2t_{n-1}+2t_{n-2}+3, \tag{15.22}
$$

for $n>1$.

*Hint:* Let $u_n$ be the number of moves used by procedure $P_2(n)$. Express each of $t_n$ and $u_n$ as linear combinations of $t_{n-1}$ and $u_{n-1}$ and solve for $t_n$.

**(e)** Derive values $a,b,c,\alpha,\beta$ such that

$$
t_n=a\alpha^n+b\beta^n+c.
$$

Conclude that $t_n=o(s_n)$.
:::

::: {.problem #prob-mcs-15-q17 origin="external" source="mcs-15-q17"}
Taking derivatives of generating functions is another useful operation. This is done termwise, that is, if

$$
F(x)=f_0+f_1x+f_2x^2+f_3x^3+\cdots,
$$

then

$$
F'(x)::=f_1+2f_2x+3f_3x^2+\cdots.
$$

For example,

$$
\frac{1}{(1-x)^2}=\left(\frac{1}{(1-x)}\right)'=1+2x+3x^2+\cdots
$$

so

$$
H(x)::=\frac{x}{(1-x)^2}=0+1x+2x^2+3x^3+\cdots
$$

is the generating function for the sequence of nonnegative integers. Therefore

$$
\frac{1+x}{(1-x)^3}=H'(x)=1+2^2x+3^2x^2+4^2x^3+\cdots,
$$

so

$$
\frac{x^2+x}{(1-x)^3}=xH'(x)=0+1x+2^2x^2+3^2x^3+\cdots+n^2x^n+\cdots
$$

is the generating function for the nonnegative integer squares.

**(a)** Prove that for all $k\in\mathbb{N}$, the generating function for the nonnegative integer $k$th powers is a quotient of polynomials in $x$. That is, for all $k\in\mathbb{N}$ there are polynomials $R_k(x)$ and $S_k(x)$ such that

$$
[x^n]\left(\frac{R_k(x)}{S_k(x)}\right)=n^k. \tag{15.23}
$$

*Hint:* Observe that the derivative of a quotient of polynomials is also a quotient of polynomials. It is not necessary work out explicit formulas for $R_k$ and $S_k$ to prove this part.

**(b)** Conclude that if $f(n)$ is a function on the nonnegative integers defined recursively in the form

$$
f(n)=af(n-1)+bf(n-2)+cf(n-3)+p(n)\alpha^n
$$

where the $a,b,c,\alpha\in\mathbb{C}$ and $p$ is a polynomial with complex coefficients, then the generating function for the sequence $f(0),f(1),f(2),\dots$ will be a quotient of polynomials in $x$, and hence there is a closed form expression for $f(n)$.

*Hint:* Consider

$$
\frac{R_k(\alpha x)}{S_k(\alpha x)}
$$
:::

::: {.problem #prob-mcs-15-q18 origin="external" source="mcs-15-q18"}
The method of partial fractions can only be applied to rational functions—that is, quotients of polynomials—and there are many interesting generating functions that are not of this form. Catalan numbers come up frequently in counting the sizes of various recursively defined sets—there are in fact hundreds of interpretations of these numbers![^mcs-15-q18-fn]

[^mcs-15-q18-fn]: <https://en.wikipedia.org/wiki/Catalan_number>

We are only going to look at one that is relevant to a familiar recursively defined set RecMatch of strings of matched brackets given in Definition 6.2.1.

The $n$th Catalan number, $c_n$, is equal to the number of strings in RecMatch having exactly $n$ left brackets.

Note that $c_0=1$ since $\lambda$ is the only string in RecMatch with 0 left brackets.

**(a)** Find a recursive definition for $c_n$ in terms of $c_0,c_1,\dots c_{n-1}$ for $n\ge1$. (*Hint: assuming s and t are in RecMatch, what are the possible pairs of integers describing the numbers of left brackets in each such that* [ s ] t *has exactly n left brackets in total?*)

**(b)** Show that the generating function $C(x)$ corresponding to $\langle c_0,c_1,c_2,\dots\rangle$ satisfies the following equation

$$
C(x)=1+xC(x)^2. \tag{15.24}
$$

Solving for $C(x)$ in (15.24) shows that one of the two possible generating functions corresponding to the Catalan numbers is

$$
C(x)=\frac{1-\sqrt{1-4x}}{2x}
$$

**(c)** Use this generating function to show that

$$
c_n=\frac{1}{n+1}\binom{2n}{n}\quad\text{for } n\ge0.
$$

*Hint:* It may be easier to find a closed form for the coefficient $[x^n]2xC(x)$ first.

*Note (these notes):* RecMatch (MCS Definition 6.2.1) is the set of strings over $\{[\,,\,]\}$ defined by: the empty string $\lambda$ is in RecMatch, and if $s,t\in$ RecMatch then $[\,s\,]\,t\in$ RecMatch. See also @thm-catalan-gf.
:::

::: {.problem #prob-mcs-15-q19 origin="external" source="mcs-15-q19"}
Generating functions provide an interesting way to count the number of strings of matched brackets. To do this, we'll use a description of these strings as the set, GoodCount, of strings of brackets with a good count.[^mcs-15-q19-fn]

[^mcs-15-q19-fn]: Problem 6.16 also examines these strings.

Namely, one precise way to determine if a string is matched is to start with 0 and read the string from left to right, adding 1 to the count for each left bracket and subtracting 1 from the count for each right bracket. For example, here are the counts for the two strings above

$$
\begin{array}{ccccccccccccc}
 & [ & ] & ] & [ & [ & [ & [ & [ & ] & ] & ] & ] \\
0 & 1 & 0 & -1 & 0 & 1 & 2 & 3 & 4 & 3 & 2 & 1 & 0
\end{array}
$$

$$
\begin{array}{ccccccccccc}
 & [ & [ & [ & ] & ] & [ & ] & ] & [ & ] \\
0 & 1 & 2 & 3 & 2 & 1 & 2 & 1 & 0 & 1 & 0
\end{array}
$$

A string has a *good count* if its running count never goes negative and ends with 0. So the second string above has a good count, but the first one does not because its count went negative at the third step.

**Definition.** Let

$$
\text{GoodCount}::=\{s\in\{\,]\,,\,[\,\}^*\mid s\text{ has a good count}\}.
$$

The matched strings can now be characterized precisely as this set of strings with good counts.

Let $c_n$ be the number of strings in GoodCount with exactly $n$ left brackets, and let $C(x)$ be the generating function for these numbers:

$$
C(x)::=c_0+c_1x+c_2x^2+\cdots.
$$

**(a)** The *wrap* of a string, $s$, is the string, $[\,s\,]$, that starts with a left bracket followed by the characters of $s$, and then ends with a right bracket. Explain why the generating function for the wraps of strings with a good count is $xC(x)$.

*Hint:* The wrap of a string with good count also has a good count that starts and ends with 0 and remains *positive* everywhere else.

**(b)** Explain why, for every string, $s$, with a good count, there is a unique sequence of strings $s_1,\dots,s_k$ that are wraps of strings with good counts and $s=s_1\cdots s_k$. For example, the string $r::=[[\,]]\,[\,]\,[[\,][\,]]\in$ GoodCount equals $s_1s_2s_3$ where $s_1::=[[\,]]$, $s_2::=[\,]$, $s_3::=[[\,][\,]]$, and this is the only way to express $r$ as a sequence of wraps of strings with good counts.

**(c)** Conclude that

$$
C=1+xC+(xC)^2+\cdots+(xC)^n+\cdots, \tag{15.25}
$$

so

$$
C=\frac{1}{1-xC}, \tag{15.26}
$$

and hence

$$
C=\frac{1\pm\sqrt{1-4x}}{2x}. \tag{15.27}
$$

Let $D(x)::=2xC(x)$. Expressing $D$ as a power series

$$
D(x)=d_0+d_1x+d_2x^2+\cdots,
$$

we have

$$
c_n=\frac{d_{n+1}}{2}. \tag{15.28}
$$

**(d)** Use (15.27), (15.28), and the value of $c_0$ to conclude that

$$
D(x)=1-\sqrt{1-4x}.
$$

**(e)** Prove that

$$
d_n=\frac{(2n-3)\cdot(2n-5)\cdots5\cdot3\cdot1\cdot2^n}{n!}.
$$

*Hint:* $d_n=D^{(n)}(0)/n!$

**(f)** Conclude that

$$
c_n=\frac{1}{n+1}\binom{2n}{n}.
$$

*Note (these notes):* "the two strings above" are the two example strings whose counts are shown in the tables.
:::

::: {.problem #prob-mcs-15-q24 origin="external" source="mcs-15-q24"}
In the context of formal series, a number $r$ may be used to indicate the sequence

$$
(r,0,0,\dots,0,\dots).
$$

For example the number 1 may be used to indicate the identity series, $I$, and 0 may indicate to the zero series, $Z$. Whether "$r$" means the number or the sequence is supposed to be clear from context.

Verify that in the ring of formal power series,

$$
r\otimes(g_0,g_1,g_2,\dots)=(rg_0,rg_1,rg_2,\dots).
$$

In particular,

$$
-(g_0,g_1,g_2,\dots)=-1\otimes(g_0,g_1,g_2,\dots).
$$
:::

::: {.problem #prob-mcs-15-q25 origin="external" source="mcs-15-q25"}
Define the formal power series

$$
X::=(0,1,0,0,\dots,0,\dots).
$$

**(a)** Explain why $X$ has no reciprocal.

*Hint:* What can you say about $x\cdot(g_0+g_1x+g_2x^2+\cdots)$?

**(b)** Use the definition of power series multiplication, $\otimes$, to prove carefully that

$$
X\otimes(g_0,g_1,g_2,\dots)=(0,g_0,g_1,g_2,\dots).
$$

**(c)** Recursively define $X^n$ for $n\in\mathbb{N}$ by

$$
\begin{aligned}
X^0 &::= I::=(1,0,0,\dots,0,\dots),\\
X^{n+1} &::= X\otimes X^n.
\end{aligned}
$$

Verify that the monomial $x^n$ refers to the same power series as $X^n$.
:::

::: {.problem #prob-mcs-15-q26 origin="external" source="mcs-15-q26"}
Show that a sequence $G::=(g_0,g_1,\dots)$ has a multiplicative inverse in the ring of formal power series iff $g_0\ne0$.
:::
