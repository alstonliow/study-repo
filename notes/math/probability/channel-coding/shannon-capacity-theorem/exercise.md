::: {.problem #prob-mit6441ps-7-q5 origin="external" source="mit6441ps-7-q5"}
A magician is performing card tricks on stage. In each round he takes a shuffled deck of $52$ cards and asks someone to pick a random card $N$ from the deck, which is then revealed to the audience. Assume the magician can prepare an arbitrary ordering of cards in the deck (before each round) and that $N$ is distributed binomially on $\{0,\dots,51\}$ with mean $\frac{51}2$.

1. What is the maximal number of bits per round that he can send over to his companion in the room? (in the limit of infinitely many rounds)
2. Is communication possible if $N$ were uniform on $\{0,\dots,51\}$? (In practice, however, nobody ever picks the top or the bottom ones)
:::

::: {.problem #prob-mit6441ps-8-q6 origin="external" source="mit6441ps-8-q6"}
Consider the additive noise channel with $\mathcal A=\mathcal B=\mathbb F_2$ and $P_{Y^n\mid X^n}\colon\mathbb F_2^n\to\mathbb F_2^n$ specified by
$$Y^n=X^n+Z^n,$$
where $Z^n=(Z_1,\dots,Z_n)$ is a stationary Markov chain with $P_{Z_2\mid Z_1}(0\mid1)=P_{Z_2\mid Z_1}(1\mid0)=\tau$. Find the Shannon capacity
$$C=\lim_{\epsilon\to0^+}\liminf_{n\to\infty}\frac1n\log M^*(n,\epsilon).$$
(Hint: your proof should work for an arbitrary stationary ergodic noise process $Z^\infty=(Z_1,\dots)$). Can the capacity be achieved by linear codes?
:::
