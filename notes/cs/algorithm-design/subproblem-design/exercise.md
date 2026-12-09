::: {.problem #prob-mit6006s20-7-q2 origin="external" source="mit6006s20-7-q2"}
**Caged Cats**

Ting Kiger is an eccentric personality who owns $n$ pet tigers and $n^2$ cages.

- Each tiger $i$ has known positive integer age $a_i$ and size $s_i$ (no two have the same age or size).
- Each cage $j$ has known positive integer capacity $c_j$ and distance $d_j$ from Ting's bedroom (no two have the same capacity or distance).

Ting needs to assign each tiger its own cage.

- Ting favors older tigers and wants them to sleep closer to his bedroom, i.e., any two tigers $x$ and $y$ with ages $a_x<a_y$ must be assigned to cages $X$ and $Y$ respectively such that $d_Y<d_X$.
- A tiger $i$ assigned to cage $c_j$ will experience positive discomfort $s_i-c_j$ if $s_i>c_j$, but will not experience any discomfort if $s_i\le c_j$.

Describe an $O(n^3)$-time algorithm to assign tigers to cages that favors older tigers and minimizes the total discomfort experienced by the tigers.

*Note (these notes):* Problem Set 7 begins: "Please solve each of the following problems using dynamic programming. For each problem, be sure to define a set of subproblems, relate the subproblems recursively, argue the relation is acyclic, provide base cases, construct a solution to the original problem from the subproblems, and analyze running time. Correct but inefficient dynamic programs will be awarded significant partial credit."
:::

::: {.problem #prob-mit6006s20-7-q4 origin="external" source="mit6006s20-7-q4"}
**Pizza Partitioning**

Liza Pover and her little brother Lie Pover want to share a round pizza pie that has been cut into $2n$ equal sector slices along rays from the center at angles $\alpha_i=i\pi/n$ for $i\in\{0,1,\dots,2n\}$, where $\alpha_0=\alpha_{2n}$. Each slice $i$ between angles $\alpha_i$ and $\alpha_{i+1}$ has a known integer tastiness $t_i$ (which might be negative). To be "fair" to her little brother, Liza decides to eat slices in the following way:

- They will each take turns choosing slices of pizza to eat: Liza starts as the chooser.
- If there is only one slice remaining, the chooser eats that slice, and eating stops.
- Otherwise the chooser does the following:
  - Angle $\alpha_i$ is proper if there is at least one uneaten slice on either side of the line passing through the center of the pizza at angle $\alpha_i$.
  - The chooser picks any number $i\in\{1,\dots,2n\}$ where $\alpha_i$ is proper, and eats all uneaten slices counter-clockwise around the pizza from angle $\alpha_i$ to angle $\alpha_i+\pi$.
  - Once the chooser has eaten, the other sibling becomes the chooser, and eating continues.

Liza wants to maximize the total tastiness of slices she will eat. Describe an $O(n^3)$-time algorithm to find the maximum total tastiness Liza can guarantee herself via this selection process.

*Note (these notes):* Problem Set 7 begins: "Please solve each of the following problems using dynamic programming. For each problem, be sure to define a set of subproblems, relate the subproblems recursively, argue the relation is acyclic, provide base cases, construct a solution to the original problem from the subproblems, and analyze running time. Correct but inefficient dynamic programs will be awarded significant partial credit."
:::

::: {.problem #prob-mit6006s20-7-q5 origin="external" source="mit6006s20-7-q5"}
**Shorting Stocks**

Bordan Jelfort is a short seller at a financial trading firm. He has collected stock price information from $s$ different companies $C=(c_0,\dots,c_{s-1})$ for $n$ consecutive days. Stock price information for a company $c_i$ is a chronological sequence $P_i=(p_0,\dots,p_{nk-1})$ of $nk$ prices, where each price is a positive integer and prices $\{p_{kj},\dots,p_{kj+k-1}\}$ all occur on day $j$ for $j\in\{0,\dots,n-1\}$. The shorting value of a company is the length of the longest chronological subsequence of strictly decreasing prices for that company that doesn't skip days: if the sequence contains two prices on different days $i$ and $j$ with $i<j$, then the sequence must also contain at least one price from every day in $\{i,\dots,j\}$.

(a) Describe an $O(snk^2)$-time algorithm to determine which company $c_i$ has the highest shorting value, and return a longest subsequence $S$ of decreasing subsequences of prices from $P_i$ that doesn't skip days.

(b) Write a Python function `short_company(C, P, n, k)` that implements your algorithm from part (a) using the template code provided. You can download the code template and some test cases from the website.

```python
def short_company(C, P, n, k):
    '''
    Input:  C | Tuple of s = |C| strings representing names of companies
            P | Tuple of s lists each of size nk representing prices
            n | Number of days of price information
            k | Number of prices in one day
    Output: c | Name of a company with highest shorting value
            S | List containing a longest subsequence of
              | decreasing prices from c that doesn't skip days
    '''
    c = C[0]
    S = []
    ##################
    # YOUR CODE HERE #
    ##################
    return (c, S)
```

*Note (these notes):* Problem Set 7 begins: "Please solve each of the following problems using dynamic programming. For each problem, be sure to define a set of subproblems, relate the subproblems recursively, argue the relation is acyclic, provide base cases, construct a solution to the original problem from the subproblems, and analyze running time. Correct but inefficient dynamic programs will be awarded significant partial credit."
:::

::: {.problem #prob-mit6006r-15-q1 origin="external" source="mit6006r-15-q1"}
**Simplified Blackjack**

We define a simplified version of the game blackjack between one player and a dealer. A deck of cards is an ordered sequence of $n$ cards $D=(c_1,\dots,c_n)$, where each card $c_i$ is an integer between $1$ and $10$ inclusive (unlike in real blackjack, aces will always have value $1$). Blackjack is played in rounds. In one round, the dealer will draw the top two cards from the deck (initially $c_1$ and $c_2$), then the player will draw the next two cards (initially $c_3$ and $c_4$), and then the player may either choose to draw or not draw one additional card (a hit).

The player wins the round if the value of the player's hand (i.e., the sum of cards drawn by the player in the round) is $\le 21$ and exceeds the value of the dealer's hand; otherwise, the player loses the round. The game ends when a round ends with fewer than $5$ cards remaining in the deck. Given a deck of $n$ cards with a known order, describe an $O(n)$-time algorithm to determine the maximum number of rounds the player can win by playing simplified blackjack with the deck.
:::

::: {.problem #prob-mit6006r-15-q2 origin="external" source="mit6006r-15-q2"}
**Text Justification**

Text Justification is the problem of fitting a sequence of $n$ space separated words into a column of lines with constant width $s$, to minimize the amount of white-space between words. Each word can be represented by its width $w_i<s$. A good way to minimize white space in a line is to minimize *badness* of a line. Assuming a line contains words from $w_i$ to $w_j$, the badness of the line is defined as $b(i,j)=(s-(w_i+\dots+w_j))^3$ if $s>(w_i+\dots+w_j)$, and $b(i,j)=\infty$ otherwise. A good text justification would then partition words into lines to minimize the sum total of badness over all lines containing words. The cubic power heavily penalizes large white space in a line. Microsoft Word uses a greedy algorithm to justify text that puts as many words into a line as it can before moving to the next line. This algorithm can lead to some really bad lines. LaTeX on the other hand formats text to minimize this measure of white space using a dynamic program. Describe an $O(n^2)$ algorithm to fit $n$ words into a column of width $s$ that minimizes the sum of badness over all lines.
:::

::: {.problem #prob-clrs3e-15-q3 origin="external" source="clrs3e-15-q3"}
**Bitonic euclidean traveling-salesman problem**

In the euclidean traveling-salesman problem, we are given a set of $n$ points in the plane, and we wish to find the shortest closed tour that connects all $n$ points. Figure 15.11(a) shows the solution to a 7-point problem. The general problem is NP-hard, and its solution is therefore believed to require more than polynomial time (see Chapter 34).

J. L. Bentley has suggested that we simplify the problem by restricting our attention to bitonic tours, that is, tours that start at the leftmost point, go strictly rightward to the rightmost point, and then go strictly leftward back to the starting point. Figure 15.11(b) shows the shortest bitonic tour of the same 7 points. In this case, a polynomial-time algorithm is possible.

Describe an $O(n^2)$-time algorithm for determining an optimal bitonic tour. You may assume that no two points have the same $x$-coordinate and that all operations on real numbers take unit time. (Hint: Scan left to right, maintaining optimal possibilities for the two parts of the tour.)
:::

::: {.problem #prob-clrs3e-15-q4 origin="external" source="clrs3e-15-q4"}
**Printing neatly**

Consider the problem of neatly printing a paragraph with a monospaced font (all characters having the same width) on a printer. The input text is a sequence of $n$ words of lengths $l_1, l_2, \ldots, l_n$, measured in characters. We want to print this paragraph neatly on a number of lines that hold a maximum of $M$ characters each. Our criterion of "neatness" is as follows. If a given line contains words $i$ through $j$, where $i \le j$, and we leave exactly one space between words, the number of extra space characters at the end of the line is $M - j + i - \sum_{k=i}^{j} l_k$, which must be nonnegative so that the words fit on the line. We wish to minimize the sum, over all lines except the last, of the cubes of the numbers of extra space characters at the ends of lines. Give a dynamic-programming algorithm to print a paragraph of $n$ words neatly on a printer. Analyze the running time and space requirements of your algorithm.
:::

::: {.problem #prob-clrs3e-15-q8 origin="external" source="clrs3e-15-q8"}
**Image compression by seam carving**

We are given a color picture consisting of an $m \times n$ array $A[1 \ldots m, 1 \ldots n]$ of pixels, where each pixel specifies a triple of red, green, and blue (RGB) intensities. Suppose that we wish to compress this picture slightly. Specifically, we wish to remove one pixel from each of the $m$ rows, so that the whole picture becomes one pixel narrower. To avoid disturbing visual effects, however, we require that the pixels removed in two adjacent rows be in the same or adjacent columns; the pixels removed form a "seam" from the top row to the bottom row where successive pixels in the seam are adjacent vertically or diagonally.

**a.** Show that the number of such possible seams grows at least exponentially in $m$, assuming that $n > 1$.

**b.** Suppose now that along with each pixel $A[i, j]$, we have calculated a real-valued disruption measure $d[i, j]$, indicating how disruptive it would be to remove pixel $A[i, j]$. Intuitively, the lower a pixel's disruption measure, the more similar the pixel is to its neighbors. Suppose further that we define the disruption measure of a seam to be the sum of the disruption measures of its pixels.

Give an algorithm to find a seam with the lowest disruption measure. How efficient is your algorithm?
:::

::: {.problem #prob-clrs3e-15-q10 origin="external" source="clrs3e-15-q10"}
**Planning an investment strategy**

Your knowledge of algorithms helps you obtain an exciting job with the Acme Computer Company, along with a \$10,000 signing bonus. You decide to invest this money with the goal of maximizing your return at the end of 10 years. You decide to use the Amalgamated Investment Company to manage your investments. Amalgamated Investments requires you to observe the following rules. It offers $n$ different investments, numbered 1 through $n$. In each year $j$, investment $i$ provides a return rate of $r_{ij}$. In other words, if you invest $d$ dollars in investment $i$ in year $j$, then at the end of year $j$, you have $d r_{ij}$ dollars. The return rates are guaranteed, that is, you are given all the return rates for the next 10 years for each investment. You make investment decisions only once per year. At the end of each year, you can leave the money made in the previous year in the same investments, or you can shift money to other investments, by either shifting money between existing investments or moving money to a new investement. If you do not move your money between two consecutive years, you pay a fee of $f_1$ dollars, whereas if you switch your money, you pay a fee of $f_2$ dollars, where $f_2 > f_1$.

**a.** The problem, as stated, allows you to invest your money in multiple investments in each year. Prove that there exists an optimal investment strategy that, in each year, puts all the money into a single investment. (Recall that an optimal investment strategy maximizes the amount of money after 10 years and is not concerned with any other objectives, such as minimizing risk.)

**b.** Prove that the problem of planning your optimal investment strategy exhibits optimal substructure.

**c.** Design an algorithm that plans your optimal investment strategy. What is the running time of your algorithm?

**d.** Suppose that Amalgamated Investments imposed the additional restriction that, at any point, you can have no more than \$15,000 in any one investment. Show that the problem of maximizing your income at the end of 10 years no longer exhibits optimal substructure.
:::

::: {.problem #prob-clrs3e-15-q11 origin="external" source="clrs3e-15-q11"}
**Inventory planning**

The Rinky Dink Company makes machines that resurface ice rinks. The demand for such products varies from month to month, and so the company needs to develop a strategy to plan its manufacturing given the fluctuating, but predictable, demand. The company wishes to design a plan for the next $n$ months. For each month $i$, the company knows the demand $d_i$, that is, the number of machines that it will sell. Let $D = \sum_{i=1}^{n} d_i$ be the total demand over the next $n$ months. The company keeps a full-time staff who provide labor to manufacture up to $m$ machines per month. If the company needs to make more than $m$ machines in a given month, it can hire additional, part-time labor, at a cost that works out to $c$ dollars per machine. Furthermore, if, at the end of a month, the company is holding any unsold machines, it must pay inventory costs. The cost for holding $j$ machines is given as a function $h(j)$ for $j = 1, 2, \ldots, D$, where $h(j) \ge 0$ for $1 \le j \le D$ and $h(j) \le h(j+1)$ for $1 \le j \le D - 1$.

Give an algorithm that calculates a plan for the company that minimizes its costs while fulfilling all demand. The running time should be polynomial in $n$ and $D$.
:::
