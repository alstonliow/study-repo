::: {.problem #prob-cs255hw-3-q3 origin="external" source="cs255hw-3-q3"}
(Parallel Merkle-Damgård) Recall that the Merkle-Damgård construction gives a sequential method for extending the domain of a CRHF. The tree construction in the figure below is a parallelizable approach: all the hash functions $h$ within a single level can be computed in parallel. Prove that the resulting hash function defined over $(\mathcal X^{\le L},\mathcal X)$ is collision resistant, assuming $h$ is collision resistant. Here $h$ is a compression function $h:\mathcal X^2\to\mathcal X$, and we assume the message length can be encoded as an element of $\mathcal X$.

More precisely, the hash function is defined as follows:

input: $m_1\dots m_s\in\mathcal X^s$ for some $1\le s\le L$

output: $y\in\mathcal X$

- let $t\in\mathbb Z$ be the smallest power of two such that $t\ge s$ (i.e., $t:=2^{\lceil\log_2 s\rceil}$)
- for $i=s+1$ to $t$: $m_i\leftarrow\bot$
- for $i=t+1$ to $2t-1$:
    - $\ell\leftarrow2(i-t)-1$, $r\leftarrow\ell+1$ (indices of left and right children)
    - if $m_\ell=\bot$ and $m_r=\bot$: $m_i\leftarrow\bot$ (if node has no children, set node to null)
    - else if $m_r=\bot$: $m_i\leftarrow m_\ell$ (if one child, propagate child as is)
    - else $m_i\leftarrow h(m_\ell,m_r)$ (if two children, hash with $h$)
- output $y\leftarrow h(m_{2t-1},s)$ (hash final output and message length)

*Note (these notes):* The figure of the tree for 11 blocks, with the length 11 hashed in at the end, is not reproduced.
:::

::: {.problem #prob-cs255hw-3-q4 origin="external" source="cs255hw-3-q4"}
(Davies-Meyer) In the lecture we saw that Davies-Meyer is used to convert an ideal block cipher into a collision resistant compression function. Let $E(k,m)$ be a block cipher where the message space is the same as the key space (e.g. 128-bit AES). Show that the following methods do not work:
$$f_1(x,y)=E(y,x)\oplus y\qquad\text{and}\qquad f_2(x,y)=E(x,x\oplus y)$$
That is, show an efficient algorithm for constructing collisions for $f_1$ and $f_2$. Recall that the block cipher $E$ and the corresponding decryption algorithm $D$ are both known to you.
:::
