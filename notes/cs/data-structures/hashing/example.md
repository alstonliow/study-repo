<!-- Added 2026-12-09: examples after CLRS 3e (Sections 11.3 and 11.4: the multiplication method, a member of the universal family, probe counts) in our own words. -->

::: {#exm-multiplication-method .example name="The multiplication method" level="easy"}

*Problem:* The multiplication method sets $h(k)=\lfloor m\cdot\{kA\}\rfloor$ for a constant $0<A<1$, where $\{x\}=x-\lfloor x\rfloor$ is the fractional part. Take $m=10000$ and $A=(\sqrt5-1)/2\approx0.6180339887$, and hash $k=123456$.

*Solution:*

1. Multiply: $kA\approx123456\cdot0.6180339887=76300.0041151\ldots$

2. Keep the fractional part, $\{kA\}\approx0.0041151$.

3. Scale by $m$: $10000\cdot0.0041151=41.151\ldots$, and the floor is $41$. So $h(123456)=41$.

4. Unlike the division method $k\bmod m$, no special $m$ is needed, so $m$ may be a power of $2$. With $m=2^q$ and $A=s/2^w$ for a $w$-bit integer $s$, the computation is one integer product $ks$ followed by taking the top $q$ bits of its low $w$ bits. For $k=123456$, $w=32$, $s=2654435769$ and $q=14$: $ks=327706022297664=76300\cdot2^{32}+17612864$, the low part $17612864$ has top $14$ bits $\lfloor17612864/2^{18}\rfloor=67$, so $h(k)=67$ in a table of $2^{14}$ slots.

:::

::: {#exm-universal-member .example name="A member of the universal family" level="easy"}

*Problem:* Use the family $h_{ab}(k)=((ak+b)\bmod p)\bmod m$ of @thm-universal-hash-family with $p=17$ and $m=6$. Evaluate $h_{3,4}(8)$, and count how many of the $p(p-1)=272$ functions send the keys $3$ and $8$ to the same slot.

*Solution:*

1. $3\cdot8+4=28$, and $28\bmod17=11$, and $11\bmod6=5$. So $h_{3,4}(8)=5$.

2. For the pair $k=3$, $l=8$ test all $(a,b)$ with $1\le a\le16$ and $0\le b\le16$: a collision means $((3a+b)\bmod17)\bmod6=((8a+b)\bmod17)\bmod6$. A direct count gives $32$ pairs $(a,b)$.

3. So a random member collides on this pair with probability $\frac{32}{272}=\frac2{17}\approx0.118$, which is below the universal bound $\frac1m=\frac16\approx0.167$ of @def-universal-hash-family.

4. The count can be explained as in the proof of the theorem: as $(a,b)$ runs over the $272$ choices, the pair $(r,s)=((3a+b)\bmod17,(8a+b)\bmod17)$ runs over all $17\cdot16=272$ pairs with $r\ne s$, each once. A collision needs $r\equiv s\pmod6$. Among $0,\dots,16$ the residue classes mod $6$ have $3$ members for residues $0,\dots,4$ and $2$ members for residue $5$ (namely $5$ and $11$). So each of the $15$ values of $r$ in the big classes has $2$ partners $s\ne r$, and each of the $2$ values $5$ and $11$ has $1$. The total is $15\cdot2+2\cdot1=32$.

:::

::: {#exm-open-addressing-probes .example name="Probe counts for open addressing" level="easy"}

*Problem:* In *open addressing* all items stand in the table itself, at most one per slot. Each key has its own order in which the slots are tried; looking at one slot is a *probe*. A search follows this order until it finds the key or an empty slot. *Uniform hashing* is the assumption that the order of a key is equally likely to be any of the $m!$ orders of the slots. In an open-addressing table with $n$ keys in $m$ slots (load factor $\alpha=n/m<1$) and uniform hashing, an unsuccessful search makes (these bounds are not proved here) at most $\frac1{1-\alpha}$ probes in expectation, and a successful one at most $\frac1\alpha\ln\frac1{1-\alpha}$. Evaluate both for $\alpha=0.5$ and $\alpha=0.9$.

*Solution:*

1. For $\alpha=0.5$: $\frac1{1-0.5}=2$ probes for an unsuccessful search, and $\frac1{0.5}\ln\frac1{0.5}=2\ln2\approx1.386$ for a successful one.

2. For $\alpha=0.9$: $\frac1{1-0.9}=10$ probes, and $\frac1{0.9}\ln10\approx2.558$.

3. Going from a half-full to a $90\%$ full table multiplies the cost of an unsuccessful search by $5$ but that of a successful search by less than $2$, because a successful search looks for a key inserted earlier, when the table was emptier. In a chained table (@thm-chain-length) the same loads cost about $1+\alpha$ probes, which is why open addressing needs a table that is kept well below full.

:::
