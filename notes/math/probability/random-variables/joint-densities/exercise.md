::: {.problem #prob-cs70hw-13-q4 origin="external" source="cs70hw-13-q4"}
**Lunch Meeting.** Alice and Bob agree to try to meet for lunch between 12 PM and 1 PM at their favorite sushi restaurant. Being extremely busy, they are unable to specify their arrival times exactly, and can say only that each of them will arrive (independently) at a time that is uniformly distributed within the hour. In order to avoid wasting precious time, if the other person is not there when they arrive they agree to wait exactly fifteen minutes before leaving. What is the probability that they will actually meet for lunch? (hint: Sketch the joint distribution of the arrival times of Alice and Bob. What parts of the distribution corresponds to them meeting for lunch?)
:::

::: {.problem #prob-cs70hw-14-q1 origin="external" source="cs70hw-14-q1"}
**Short Answer.**

(a) Let $X$ be uniform on the interval $[0, 2]$, and define $Y = 2X + 1$. Find the PDF, CDF, expectation, and variance of $Y$.

(b) Let $X$ and $Y$ have joint distribution
$$f(x, y) = \begin{cases} cxy + 1/4 & x \in [1, 2] \text{ and } y \in [0, 2] \\ 0 & \text{else} \end{cases}$$
Find the constant $c$. Are $X$ and $Y$ independent?
:::

::: {.problem #prob-cs70hw-14-q5 origin="external" source="cs70hw-14-q5"}
**Uniform Means.** To keep the doctor away, Bob goes to the supermarket to buy an apple. Let $X_1, X_2, \ldots, X_n$ be $n$ independent and identically distributed uniform random variables on the interval $[0, 1]$ (where $n$ is a positive integer), where $X_i$ is the quality of the $i$th apple Bob sees.

(a) Let $Y = \min\{X_1, X_2, \ldots, X_n\}$ be the quality of the worst apple Bob will see. Find $E(Y)$. [Hint: Use the tail sum formula, which says the expected value of a nonnegative random variable is $E(X) = \int_0^\infty P(X > x)\, dx$. Note that we can use the tail sum formula since $Y \ge 0$.]

(b) Let $Z = \max\{X_1, X_2, \ldots, X_n\}$ be the quality of the best apple Bob will see. Find $E(Z)$. [Hint: Find the CDF.]
:::
