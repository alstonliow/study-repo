---
title: "Belief Propagation on Trees"
sources: [cs228-4]
requires: [ai/graphical-models/markov-random-fields]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Junction tree algorithm", belief propagation part, in our own wording; the chain numbers are our own and were computed exactly in Python. -->

Variable elimination (@def-variable-elimination) answers one query and then throws its intermediate factors away, although the next query needs the same ones. On a tree the intermediate factors are messages along edges, and caching them answers every marginal at once.

::: {#def-sum-product .definition name="Sum-product message passing"}

Let $p(x)=\frac1Z\prod_i\phi_i(x_i)\prod_{(i,j)\in E}\phi_{ij}(x_i,x_j)$ be a pairwise MRF on a tree. A node $i$ is *ready* to send to a neighbour $j$ once it has received messages from all its other neighbours; the message is
$$
m_{i\to j}(x_j)=\sum_{x_i}\phi_i(x_i)\,\phi_{ij}(x_i,x_j)\prod_{\ell\in N(i)\setminus j}m_{\ell\to i}(x_i).
$$
After all messages are sent, $p(x_i)\propto\phi_i(x_i)\prod_{\ell\in N(i)}m_{\ell\to i}(x_i)$.

:::

::: {#thm-sum-product-exact .theorem name="Sum-product is exact on trees"}

On a tree, message passing terminates after exactly $2|E|$ messages and the formula above gives the exact marginals.

:::

::: {.proof}

1. A leaf is ready at the start, and in a tree some node is always ready until all messages are sent, so the schedule never stalls. Each edge carries one message per direction, giving $2|E|$.
2. Root the tree at $i$ and eliminate variables from the leaves upward, parent of $x_j$ being $x_k$. Eliminating $x_j$ produces the factor $\tau(x_k)=\sum_{x_j}\phi_{jk}(x_j,x_k)\,\phi_j(x_j)\prod_{\ell}\tau_\ell(x_j)$ over the children $\ell$ of $j$, whose scope is a single variable, so no factor larger than a pair ever appears.
3. This $\tau$ is exactly $m_{j\to k}$ by induction on the height of the subtree, and it does not depend on which node is the root, only on the direction of the edge.
4. Eliminating everything except $x_i$ therefore leaves $\phi_i(x_i)\prod_{\ell\in N(i)}m_{\ell\to i}(x_i)$, which by @thm-variable-elimination is proportional to $p(x_i)$.

:::

::: {#exm-bp-chain .example name="A three-variable chain"}

Take the chain $x_1\text{–}x_2\text{–}x_3$ with every edge factor $\phi(x,y)=10$ if $x=y=1$, $5$ if $x=y=0$, $1$ otherwise (as in @exm-mrf-voting), and no unary factors. The message from $x_1$ to $x_2$ is $m_{1\to2}(x_2)=\sum_{x_1}\phi(x_1,x_2)$, that is $(6,11)$ for $x_2=0,1$; by symmetry $m_{3\to2}=(6,11)$. The belief at $x_2$ is $(6\cdot6,\,11\cdot11)=(36,121)$ with total $157=Z$, so $P(x_2=1)=121/157\approx0.771$. The message to $x_3$ is $m_{2\to3}=(41,116)$.

:::

::: {#fig-belief-propagation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (x1) at (0,0) {$x_1$};
\node[small vertex] (x2) at (3,0) {$x_2$};
\node[small vertex] (x3) at (6,0) {$x_3$};
\draw (x1) -- (x2) -- (x3);
\draw[->,hl] (0.4,0.45) to[bend left] node[lab,above] {$(6,11)$} (2.6,0.45);
\draw[->,hl] (5.6,0.45) to[bend right] node[lab,above] {$(6,11)$} (3.4,0.45);
\draw[->,faint] (2.6,-0.45) to[bend right] node[lab,below] {$(41,116)$} (5.6,-0.45);
\end{tikzpicture}
\end{center}
```

Messages on the chain; the two highlighted ones meet at $x_2$.

:::

## Factor trees

On a factor graph that is a tree, messages alternate. A variable sends to a factor the product of the messages from its other factors; a factor $f_s$ sends to a variable $x_i$
$$
\mu_{s\to i}(x_i)=\sum_{x_{N(s)\setminus i}}f_s(x_{N(s)})\prod_{j\in N(s)\setminus i}\nu_{j\to s}(x_j).
$$
Only factor-to-variable messages sum.

## Max-product

::: {#def-max-product .definition name="Max-product message passing"}

Replacing every sum by a maximum in @def-sum-product gives *max-product*, which computes $\max_x\tilde p(x)$ on a tree, because $\max$ distributes over products of non-negative numbers just as $\sum$ does. To recover an maximiser $\arg\max_x\tilde p(x)$ each message also stores a back-pointer to the maximising value of the sender.

:::

The chain of @exm-bp-chain gives $\max\tilde p=100$ at $x=(1,1,1)$. On a chain, max-product with back-pointers is the Viterbi algorithm (@thm-viterbi).
