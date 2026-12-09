::: {.problem #prob-mit6046s15-2-q1 origin="external" source="mit6046s15-2-q1"}
**Pattern Matching**

Suppose you are given a source string $S[0..n-1]$ of length $n$, consisting of symbols $a$ and $b$. Suppose further that you are given a pattern string $P[0..m-1]$ of length $m\ll n$, consisting of symbols $a$, $b$, and $*$, representing a pattern to be found in string $S$. The symbol $*$ is a "wild card" symbol, which matches a single symbol, either $a$ or $b$. The other symbols must match exactly.

The problem is to output a sorted list $M$ of valid "match positions", which are positions $j$ in $S$ such that pattern $P$ matches the substring $S[j..j+|P|-1]$. For example, if $S=a\,b\,a\,b\,b\,a\,b$ and $P=a\,b\,*$, then the output $M$ should be $[0,2]$.

(a) Describe a straightforward, naïve algorithm to solve the problem. Your algorithm should run in time $O(nm)$.

(b) Give an algorithm to solve the problem by reducing it to the problem of polynomial multiplication. Specifically, describe how to convert strings $S$ and $P$ into polynomials such that the product of the polynomials allows you to determine the answer $M$. Give examples to illustrate your polynomial representation of the inputs and your way of determining outputs from the product, based on the example $S$ and $P$ strings given above.

(c) Suppose you combine your solution to Part (b) with an FFT algorithm for polynomial multiplication, as presented in Lecture 3. What is the time complexity of the resulting solution to the string matching problem?

(d) Now consider the same problem but with a larger symbol alphabet. Specifically, suppose you are given a representation of a DNA strand as a string $D[0..n-1]$ of length $n$, consisting of symbols $A$, $C$, $G$, and $T$; and you are given a pattern string $P[0..m-1]$ of length $m\ll n$, consisting of symbols $A$, $C$, $G$, $T$, and $*$.

The problem is, again, to output a sorted list $M$ of valid "match positions", which are positions $j$ in $D$ such that pattern $P$ matches the substring $D[j..j+|P|-1]$. For example, if $D=A\,C\,G\,A\,C\,C\,A\,T$ and $P=A\,C\,*\,A$, then the output $M$ should be $[0,3]$.

Based on your solutions to Parts (b) and (c), give an efficient algorithm for this setting. Illustrate your algorithm on the example above.
:::

::: {.problem #prob-mit18335-38-q1 origin="external" source="mit18335-38-q1"}
Prove that equation (2) really is the inverse of equation (1). Hint: subsitute (1) into (2), interchange the order of the two sums, and sum the geometric series.

*Note (these notes):* Equations (1) and (2) are the DFT and its inverse for $N$ complex numbers: (1) $y_k=\sum_{n=0}^{N-1}x_ne^{-\frac{2\pi i}{N}nk}$ and (2) $x_n=\frac1N\sum_{k=0}^{N-1}y_ke^{+\frac{2\pi i}{N}nk}$. This is @prp-inverse-dft with $\omega_N=e^{-2\pi i/N}$.
:::

::: {.problem #prob-clrs3e-30-q1 origin="external" source="clrs3e-30-q1"}
**Divide-and-conquer multiplication**

**a.** Show how to multiply two linear polynomials $ax + b$ and $cx + d$ using only three multiplications. (Hint: One of the multiplications is $(a+b)\cdot(c+d)$.)

**b.** Give two divide-and-conquer algorithms for multiplying two polynomials of degree-bound $n$ in $\Theta(n^{\lg 3})$ time. The first algorithm should divide the input polynomial coefficients into a high half and a low half, and the second algorithm should divide them according to whether their index is odd or even.

**c.** Show how to multiply two $n$-bit integers in $O(n^{\lg 3})$ steps, where each step operates on at most a constant number of 1-bit values.
:::

::: {.problem #prob-clrs3e-30-q2 origin="external" source="clrs3e-30-q2"}
**Toeplitz matrices**

A Toeplitz matrix is an $n \times n$ matrix $A = (a_{ij})$ such that $a_{ij} = a_{i-1,j-1}$ for $i = 2, 3, \ldots, n$ and $j = 2, 3, \ldots, n$.

**a.** Is the sum of two Toeplitz matrices necessarily Toeplitz? What about the product?

**b.** Describe how to represent a Toeplitz matrix so that you can add two $n \times n$ Toeplitz matrices in $O(n)$ time.

**c.** Give an $O(n \lg n)$-time algorithm for multiplying an $n \times n$ Toeplitz matrix by a vector of length $n$. Use your representation from part (b).

**d.** Give an efficient algorithm for multiplying two $n \times n$ Toeplitz matrices. Analyze its running time.
:::

::: {.problem #prob-clrs3e-30-q3 origin="external" source="clrs3e-30-q3"}
**Multidimensional fast Fourier transform**

We can generalize the 1-dimensional discrete Fourier transform defined by equation (30.8) to $d$ dimensions. The input is a $d$-dimensional array $A = (a_{j_1,j_2,\ldots,j_d})$ whose dimensions are $n_1, n_2, \ldots, n_d$, where $n_1 n_2 \cdots n_d = n$. We define the $d$-dimensional discrete Fourier transform by the equation
$$y_{k_1,k_2,\ldots,k_d} = \sum_{j_1=0}^{n_1-1}\sum_{j_2=0}^{n_2-1}\cdots\sum_{j_d=0}^{n_d-1} a_{j_1,j_2,\ldots,j_d}\,\omega_{n_1}^{j_1k_1}\omega_{n_2}^{j_2k_2}\cdots\omega_{n_d}^{j_dk_d}$$
for $0 \le k_1 < n_1$, $0 \le k_2 < n_2$, $\ldots$, $0 \le k_d < n_d$.

**a.** Show that we can compute a $d$-dimensional DFT by computing 1-dimensional DFTs on each dimension in turn. That is, we first compute $n/n_1$ separate 1-dimensional DFTs along dimension 1. Then, using the result of the DFTs along dimension 1 as the input, we compute $n/n_2$ separate 1-dimensional DFTs along dimension 2. Using this result as the input, we compute $n/n_3$ separate 1-dimensional DFTs along dimension 3, and so on, through dimension $d$.

**b.** Show that the ordering of dimensions does not matter, so that we can compute a $d$-dimensional DFT by computing the 1-dimensional DFTs in any order of the $d$ dimensions.

**c.** Show that if we compute each 1-dimensional DFT by computing the fast Fourier transform, the total time to compute a $d$-dimensional DFT is $O(n \lg n)$, independent of $d$.
:::

::: {.problem #prob-clrs3e-30-q4 origin="external" source="clrs3e-30-q4"}
**Evaluating all derivatives of a polynomial at a point**

Given a polynomial $A(x)$ of degree-bound $n$, we define its $t$th derivative by
$$A^{(t)}(x) = \begin{cases} A(x) & \text{if } t = 0, \\ \dfrac{d}{dx}A^{(t-1)}(x) & \text{if } 1 \le t \le n-1, \\ 0 & \text{if } t \ge n. \end{cases}$$
From the coefficient representation $(a_0, a_1, \ldots, a_{n-1})$ of $A(x)$ and a given point $x_0$, we wish to determine $A^{(t)}(x_0)$ for $t = 0, 1, \ldots, n-1$.

**a.** Given coefficients $b_0, b_1, \ldots, b_{n-1}$ such that
$$A(x) = \sum_{j=0}^{n-1} b_j (x - x_0)^j,$$
show how to compute $A^{(t)}(x_0)$, for $t = 0, 1, \ldots, n-1$, in $O(n)$ time.

**b.** Explain how to find $b_0, b_1, \ldots, b_{n-1}$ in $O(n \lg n)$ time, given $A(x_0 + \omega_n^k)$ for $k = 0, 1, \ldots, n-1$.

**c.** Prove that
$$A(x_0 + \omega_n^k) = \sum_{r=0}^{n-1} \frac{\omega_n^{kr}}{r!}\left(\sum_{j=0}^{n-1} f(j)\,g(r-j)\right),$$
where $f(j) = a_j \cdot j!$ and
$$g(l) = \begin{cases} x_0^{-l}/(-l)! & \text{if } -(n-1) \le l \le 0, \\ 0 & \text{if } 1 \le l \le n-1. \end{cases}$$

**d.** Explain how to evaluate $A(x_0 + \omega_n^k)$ for $k = 0, 1, \ldots, n-1$ in $O(n \lg n)$ time. Conclude that we can evaluate all nontrivial derivatives of $A(x)$ at $x_0$ in $O(n \lg n)$ time.
:::

::: {.problem #prob-clrs3e-30-q5 origin="external" source="clrs3e-30-q5"}
**Polynomial evaluation at multiple points**

We have seen how to evaluate a polynomial of degree-bound $n$ at a single point in $O(n)$ time using Horner's rule. We have also discovered how to evaluate such a polynomial at all $n$ complex roots of unity in $O(n \lg n)$ time using the FFT. We shall now show how to evaluate a polynomial of degree-bound $n$ at $n$ arbitrary points in $O(n \lg^2 n)$ time.

To do so, we shall assume that we can compute the polynomial remainder when one such polynomial is divided by another in $O(n \lg n)$ time, a result that we state without proof. For example, the remainder of $3x^3 + x^2 - 3x + 1$ when divided by $x^2 + x + 2$ is
$$(3x^3 + x^2 - 3x + 1) \bmod (x^2 + x + 2) = -7x + 5.$$
Given the coefficient representation of a polynomial $A(x) = \sum_{k=0}^{n-1} a_k x^k$ and $n$ points $x_0, x_1, \ldots, x_{n-1}$, we wish to compute the $n$ values $A(x_0), A(x_1), \ldots, A(x_{n-1})$. For $0 \le i \le j \le n-1$, define the polynomials $P_{ij}(x) = \prod_{k=i}^{j}(x - x_k)$ and $Q_{ij}(x) = A(x) \bmod P_{ij}(x)$. Note that $Q_{ij}(x)$ has degree at most $j - i$.

**a.** Prove that $A(x) \bmod (x - z) = A(z)$ for any point $z$.

**b.** Prove that $Q_{kk}(x) = A(x_k)$ and that $Q_{0,n-1}(x) = A(x)$.

**c.** Prove that for $i \le k \le j$, we have $Q_{ik}(x) = Q_{ij}(x) \bmod P_{ik}(x)$ and $Q_{kj}(x) = Q_{ij}(x) \bmod P_{kj}(x)$.

**d.** Give an $O(n \lg^2 n)$-time algorithm to evaluate $A(x_0), A(x_1), \ldots, A(x_{n-1})$.
:::

::: {.problem #prob-clrs3e-30-q6 origin="external" source="clrs3e-30-q6"}
**FFT using modular arithmetic**

As defined, the discrete Fourier transform requires us to compute with complex numbers, which can result in a loss of precision due to round-off errors. For some problems, the answer is known to contain only integers, and by using a variant of the FFT based on modular arithmetic, we can guarantee that the answer is calculated exactly. An example of such a problem is that of multiplying two polynomials with integer coefficients. Exercise 30.2-6 gives one approach, using a modulus of length $\Omega(n)$ bits to handle a DFT on $n$ points. This problem gives another approach, which uses a modulus of the more reasonable length $O(\lg n)$; it requires that you understand the material of Chapter 31. Let $n$ be a power of 2.

**a.** Suppose that we search for the smallest $k$ such that $p = kn + 1$ is prime. Give a simple heuristic argument why we might expect $k$ to be approximately $\ln n$. (The value of $k$ might be much larger or smaller, but we can reasonably expect to examine $O(\lg n)$ candidate values of $k$ on average.) How does the expected length of $p$ compare to the length of $n$?

Let $g$ be a generator of $\mathbb{Z}_p^*$, and let $w = g^k \bmod p$.

**b.** Argue that the DFT and the inverse DFT are well-defined inverse operations modulo $p$, where $w$ is used as a principal $n$th root of unity.

**c.** Show how to make the FFT and its inverse work modulo $p$ in time $O(n \lg n)$, where operations on words of $O(\lg n)$ bits take unit time. Assume that the algorithm is given $p$ and $w$.

**d.** Compute the DFT modulo $p = 17$ of the vector $(0, 5, 3, 7, 7, 2, 1, 6)$. Note that $g = 3$ is a generator of $\mathbb{Z}_{17}^*$.
:::

::: {.problem #prob-clrs3e-30-2-q3 origin="external" source="clrs3e-30.2-q3"}
Do Exercise 30.1-1 by using the $\Theta(n \lg n)$-time scheme.
:::

::: {.problem #prob-clrs3e-30-2-q4 origin="external" source="clrs3e-30.2-q4"}
Write pseudocode to compute $\mathrm{DFT}_n^{-1}$ in $\Theta(n \lg n)$ time.
:::
