::: {.problem #prob-cs255hw-3-q6 origin="external" source="cs255hw-3-q6"}
Alice and Bob run the Diffie-Hellman protocol in the cyclic group $G=\mathbb Z_{101}^*$ with generator $g=11$. What is the Diffie-Hellman secret $s=g^{ab}\in G$ if Alice uses $a=7$ and Bob uses $b=43$? You do not need a calculator to solve this problem!
:::

::: {.problem #prob-cs255hw-4-q3 origin="external" source="cs255hw-4-q3"}
(Commitment schemes) A commitment scheme enables Alice to commit a value $x$ to Bob. The scheme is hiding if the commitment does not reveal to Bob any information about the committed value $x$. At a later time Alice may open the commitment and convince Bob that the committed value is $x$. The commitment is binding if Alice cannot convince Bob that the committed value is some $x'\ne x$. Here is an example commitment scheme:

Public values: A group $G$ of prime order $q$ and two generators $g,h\in G$.

Commitment: To commit to an element $x\in\mathbb Z_q$ Alice does the following: (1) she chooses a random $r\in\mathbb Z_q$, (2) she computes $b=g^x\cdot h^r\in G$, and (3) she sends $b$ to Bob as her commitment to $x$.

Open: To open the commitment Alice sends $(x,r)$ to Bob. Bob verifies that $b=g^x\cdot h^r$.

Show that this scheme is hiding and binding.

a. To prove the hiding property show that $b$ reveals no information about $x$. In other words, show that given $b$, the committed value can be any element $x'$ in $\mathbb Z_q$.

Hint: show that for any $x'\in\mathbb Z_q$ there exists a unique $r'\in\mathbb Z_q$ so that $b=g^{x'}h^{r'}$.

b. To prove the binding property show that if Alice can find a commitment $b$ and two openings $(x,r)$ and $(x',r')$, where $x\ne x'$, then Alice can compute the discrete log of $h$ base $g$. Conclude that if the discrete log problem is hard in $G$, and $h$ is chosen uniformly in $G$, then the commitment scheme must be binding.

Hint: use the fact that $b=g^xh^r=g^{x'}h^{r'}$, where Alice knows $x,r,x',r'$, to find the discrete log of $h$ base $g$.

c. Show that the commitment is additively homomorphic: given a commitment to $x\in\mathbb Z_q$ and a commitment to $y\in\mathbb Z_q$, Bob can construct a commitment to $z=ax+by$, for any $a,b\in\mathbb Z_q$ of his choice.
:::
