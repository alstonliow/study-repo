---
title: "Belief Propagation on Trees"
sources: [cs228-4]
requires: [ai/graphical-models/markov-random-fields]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Junction tree algorithm", belief propagation part, in our own wording; the chain numbers are our own and were computed exactly in Python. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 4): schedule, algorithms, evidence, decoding and smoothing on a chain. Numbers are our own, computed by a script. -->

Variable elimination (@def-variable-elimination) answers one query and then throws its intermediate factors away, although the next query needs the same ones. On a tree these factors can be stored, one on each edge and direction, and then every marginal comes at once.

Such a stored factor is a *message*. Cut the edge between $i$ and $j$: the message from $i$ to $j$ is the sum of all factors on the side of $i$, over every variable on that side, left as a function of $x_j$.

::: {#def-sum-product .definition name="Sum-product message passing"}

Let $p(x)=\frac1Z\prod_i\phi_i(x_i)\prod_{(i,j)\in E}\phi_{ij}(x_i,x_j)$ be a pairwise MRF on a tree, and let $\phi_{ji}(x_j,x_i)=\phi_{ij}(x_i,x_j)$, the transposed table. A node $i$ can send to a neighbour $j$ once it has received messages from all its other neighbours; the message is
$$
\begin{aligned}
m_{i\to j}(x_j)={}&\sum_{x_i}\phi_i(x_i)\,\phi_{ij}(x_i,x_j)\\
&\cdot\prod_{\ell\in N(i)\setminus j}m_{\ell\to i}(x_i),
\end{aligned}
$$
where an empty product is $1$. The *belief* of node $i$ is $b_i(x_i)=\phi_i(x_i)\prod_{\ell\in N(i)}m_{\ell\to i}(x_i)$, and $p(x_i)\propto b_i(x_i)$.

:::

A fixed order does this: choose a root, send from the leaves towards the root, then from the root back to the leaves.

```{=latex}
\begin{algorithm}
\caption{Sum-product on a tree}
\begin{algorithmic}
\INPUT tree, root $r$, tables $\phi_i$ and $\phi_{ij}$
\OUTPUT marginals $p_i$
\STATE order the nodes from $r$ so that parents come first
\FOR{each node $i\neq r$, in reverse order}
    \STATE $j\gets$ the parent of $i$
    \STATE compute $m_{i\to j}$ and divide it by its sum
\ENDFOR
\FOR{each node $j\neq r$, in order}
    \STATE $i\gets$ the parent of $j$
    \STATE compute $m_{i\to j}$ and divide it by its sum
\ENDFOR
\FOR{each node $i$}
    \STATE $b_i(x_i)\gets\phi_i(x_i)\prod_{\ell\in N(i)}m_{\ell\to i}(x_i)$
    \STATE $p_i\gets b_i$ divided by its sum
\ENDFOR
\RETURN $p$
\end{algorithmic}
\end{algorithm}
```

Dividing by the sum keeps the numbers from overflowing or underflowing and does not change $p_i$. Without it, the sum of any $b_i$ is $Z$. *Evidence* $x_k=v$ is put in before the messages: set $\phi_k(x_k)=0$ for every $x_k\ne v$; then $p_i$ is the marginal given $x_k=v$. If some sum is $0$, then $Z=0$: the evidence is impossible and there are no marginals. A run on a tree with a branch is in @exm-belief-propagation-tree.

::: {#thm-sum-product-exact .theorem name="Sum-product is exact on trees"}

On a tree, message passing terminates after exactly $2|E|$ messages and the beliefs of @def-sum-product give the exact marginals.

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

## Max-product

::: {#def-max-product .definition name="Max-product message passing"}

Replacing every sum by a maximum in @def-sum-product gives *max-product*, which computes $\max_x\tilde p(x)$ on a tree, where $\tilde p$ is the product of all factors, because $\max$ distributes over products of non-negative numbers just as $\sum$ does. To recover a maximiser, each message towards the root also stores a *back-pointer*: the sender's value that attains the maximum.

:::

```{=latex}
\begin{algorithm}
\caption{Max-product with back-pointers}
\begin{algorithmic}
\INPUT tree, root $r$, tables $\phi_i$ and $\phi_{ij}$
\OUTPUT an assignment $x$ of largest $\tilde p(x)$
\STATE order the nodes from $r$ so that parents come first
\FOR{each node $i\neq r$, in reverse order}
    \STATE $j\gets$ the parent of $i$
    \FOR{each value $x_j$}
        \STATE $f(x_i)\gets\phi_i(x_i)\,\phi_{ij}(x_i,x_j)\prod_{\ell\in N(i)\setminus j}m_{\ell\to i}(x_i)$
        \STATE $m_{i\to j}(x_j)\gets\max_{x_i}f(x_i)$
        \STATE $\mathrm{back}_i(x_j)\gets$ the first $x_i$ with that value
    \ENDFOR
\ENDFOR
\STATE $x_r\gets$ a maximiser of $\phi_r\prod_{\ell\in N(r)}m_{\ell\to r}$
\FOR{each node $i\neq r$, in order}
    \STATE $x_i\gets\mathrm{back}_i(x_j)$, where $j$ is the parent of $i$
\ENDFOR
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

The back-pointers cannot be replaced by taking the best value at each node separately. For two nodes with $\phi_{12}=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ both values of each node reach $2$, and choosing the first at each node gives $(0,0)$, of value $1$. The chain of @exm-bp-chain gives $\max\tilde p=100$ at $x=(1,1,1)$.

## Hidden Markov models as chains

Once the evidence is put in, a hidden Markov model (@def-hmm) is the chain $X_1$–$X_2$–…–$X_T$ with $\phi_1(x)=P(x)P(e_1\mid x)$, $\phi_t(x)=P(e_t\mid x)$ for $t\ge2$ and $\phi_{t,t+1}(x,x')=P(x'\mid x)$. The belief from the left, $\phi_t\,m_{t-1\to t}$, is proportional to the filtered $B_t$ of @thm-forward-algorithm, and the message from the right, $m_{t+1\to t}$, is the $\beta_t$ of smoothing. So sum-product is the forward–backward algorithm there, and max-product with back-pointers is the Viterbi algorithm (@thm-viterbi).

## Factor trees

On a factor graph that is a tree, messages alternate. A variable $x_j$ sends to a factor $f_s$ the product of the messages from its other factors, and $f_s$ sends to a variable $x_i$ a sum over its other variables:
$$
\begin{aligned}
\nu_{j\to s}(x_j)&=\prod_{t\in N(j)\setminus s}\mu_{t\to j}(x_j),\\
\mu_{s\to i}(x_i)&=\sum_{x_{N(s)\setminus i}}f_s(x_{N(s)})\\
&\quad\cdot\prod_{j\in N(s)\setminus i}\nu_{j\to s}(x_j).
\end{aligned}
$$
The belief of $x_i$ is the product of all $\mu_{s\to i}(x_i)$, and $p(x_i)$ is proportional to it.
