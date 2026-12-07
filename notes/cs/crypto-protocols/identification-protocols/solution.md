<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-4-q4" status="draft"}
*Table.* 1. The permutation $f$ splits $\mathcal X$ into disjoint cycles. Let $t=\lceil|\mathcal X|/B\rceil$.
2. Ignore cycles of length at most $t$. For each *long* cycle $(z_0,z_1,\dots,z_{j-1})$ with $j>t$, store the points $z_0,z_t,z_{2t},\dots$, each together with the previously stored point of the same cycle (the pair $(z_{it},z_{(i-1)t})$, and for $z_0$ the last stored point of the cycle).
3. There are fewer than $|\mathcal X|/t$ long cycles, and a cycle of length $j$ stores $\lceil j/t\rceil\le 2j/t$ points, so the table has at most $2|\mathcal X|/t\le2B$ entries (each a point and a pointer, so $O(B)$ elements).

*Inversion of $y$.* 1. Walk forward $y,f(y),f^2(y),\dots$ for at most $t$ steps.
2. If we return to $y$ before meeting a stored point, then $y$ lies on a short cycle of length $\le t$, and the element just before the return is the preimage $x$, since $f(x)=y$.
3. Otherwise $y$ lies on a long cycle, and since stored points are at most $t$ apart on it (also across the wrap-around), the walk meets a stored point $z$ within $t$ steps.
4. Look up the stored predecessor $z'$ of $z$, which lies at most $t$ steps *before* $y$ on the cycle, and walk forward from $z'$ until the next element is $y$. The element reached just before $y$ is $x=f^{-1}(y)$.
5. Each walk takes at most $2t$ evaluations of $f$, so the time is $O(t)=O(|\mathcal X|/B)$.

With memory $B$ the attacker inverts in time $|\mathcal X|/B$ instead of $|\mathcal X|$: this is the attack on unsalted hashed passwords.
:::

::: {.solution for="prob-cs255hw-4-q5" status="draft"}
a. 1. *$\hat f$ is one-way.* Take a random $(x,y)$; with overwhelming probability $y\ne0$, so $\hat f(x,y)=(f(x),0)$. Suppose an adversary $A$ finds a preimage of $(f(x),0)$ with non-negligible probability.
2. The preimage $(x',y')$ either has $y'\ne0$, in which case $f(x')=f(x)$, so $x'$ inverts $f$; or has $y'=0$, in which case $\hat f(x',y')=(0,0)$, so $f(x)=0$. The probability that $f(x)=0$ for uniform $x$ is negligible, since otherwise the constant guess $x_0$ with $f(x_0)=0$ would invert $f$ with non-negligible probability.
3. So an inverter for $\hat f$ gives an inverter for $f$: given $f(x)$, compute $A(f(x),0)$, and return its first component. This contradicts one-wayness of $f$.
4. *$\hat f^{(2)}$ is not one-way.* For $y\ne0$, $\hat f^{(2)}(x,y)=\hat f(f(x),0)=(0,0)$. For the other inputs $\hat f^{(2)}$ is also $(0,0)$ (as $\hat f(0,0)=(0,0)$). So the image is always $(0,0)$ and the adversary inverts it by outputting $(0,0)$.

b. 1. Suppose $A$ inverts $f^{(2)}$: given $f(f(x))$ for uniform $x$, it outputs $x''$ with $f(f(x''))=f(f(x))$, with non-negligible probability.
2. Build an inverter $B$ for $f$. Given $y=f(x)$ (with $x$ uniform; as $f$ is a permutation $y$ is uniform), compute $w=f(y)=f(f(x))$ and run $A(w)$. The input is distributed exactly as for $A$.
3. $A$ returns $x''$ with $f(f(x''))=f(y)$. Since $f$ is one-to-one, applying it to $f(x'')$ and $y$ gives equal values only if $f(x'')=y$.
4. So $x''$ is a preimage of $y$ under $f$. $B$ outputs it. $B$ succeeds exactly when $A$ does, so $f$ would not be one-way.

c. The step "$f(f(x''))=f(y)$ implies $f(x'')=y$" uses that $f$ is one-to-one. For a general one-way function, $f(x'')$ is only *some* preimage of $f(y)$, possibly different from $y$, and then $x''$ is not a preimage of $y$, so $B$ fails. Part (a) is an example where this actually breaks: all values collapse to $(0,0)$ and the preimage found says nothing about the challenge.
:::
