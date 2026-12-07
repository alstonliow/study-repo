::: {.problem #prob-cs255hw-4-q4 origin="external" source="cs255hw-4-q4"}
(Time-space tradeoff) Let $f:\mathcal X\to\mathcal X$ be a one-way permutation (i.e. a one-to-one function on $\mathcal X$). Show that one can build a table $T$ of size $2B$ elements of $\mathcal X$ ($B\ll|\mathcal X|$) that enables an attacker to invert $f$ in time $O(|\mathcal X|/B)$. More precisely, construct an $O(|\mathcal X|/B)$-time deterministic algorithm $A$ that takes as input the table $T$ and a $y\in\mathcal X$, and outputs an $x\in\mathcal X$ satisfying $f(x)=y$. This result suggests that the more memory the attacker has, the easier it becomes to invert functions.

Hint: choose a random point $z\in\mathcal X$ and compute the sequence
$$z_0:=z,\ z_1:=f(z),\ z_2:=f(f(z)),\ z_3:=f(f(f(z))),\dots$$
Since $f$ is a permutation, this sequence must come back to $z$ at some point (i.e. there exists some $j>0$ such that $z_j=z$). We call the resulting sequence $(z_0,z_1,\dots,z_j)$ an $f$-cycle. Let $t:=\lceil|\mathcal X|/B\rceil$. Try storing $(z_0,z_t,z_{2t},z_{3t},\dots)$ in memory. Use this table (or perhaps, several such tables) to invert an input $y\in\mathcal X$ in time $O(t)$.

Discussion: Time-space tradeoffs of this nature can be used to attack unsalted hashed passwords, as discussed in class. Time-space tradeoffs also exist for general one-way functions (not just permutations), but their performance is not as good as your time-space tradeoff above. These algorithms are called Hellman tables and discussed in Section 18.7 in the book.
:::

::: {.problem #prob-cs255hw-4-q5 origin="external" source="cs255hw-4-q5"}
(Identification protocols) In the lecture on identification protocols we saw a protocol called S/key that uses an iterated one-way function. In this question we explore the security of iterated one-way functions.

a. Let's show that the iteration of a one-way function need not be one-way. To do so, let $f:\mathcal X\to\mathcal X$ be a one-way function, where $0\in\mathcal X$. Let $\hat f:\mathcal X^2\to\mathcal X^2$ be defined as:
$$\hat f(x,y)=\begin{cases}(0,0)&\text{if }y=0\\(f(x),0)&\text{otherwise}\end{cases}$$
Show that $\hat f$ is one-way, but $\hat f^{(2)}(x,y):=\hat f(\hat f(x,y))$ is not.

b. Let's show that the iteration of a one-way permutation is also one-way (recall that a permutation is a one-to-one function). Suppose $f:\mathcal X\to\mathcal X$ is a one-way permutation. Show that $f^{(2)}(x):=f(f(x))$ is also one-way. As usual, prove the contrapositive.

c. Explain why your proof from part (b) does not apply to a one-way function. Where does the proof fail?
:::
