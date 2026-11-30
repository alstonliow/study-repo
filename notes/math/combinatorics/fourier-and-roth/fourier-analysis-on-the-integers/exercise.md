::: {.problem #prob-mit18225ps-g-q6 origin="external" source="mit18225ps-g-q6"}
*Counting solutions to a single linear equation.*

(a) Given a function $f:\mathbb Z\to\mathbb C$ with finite support, define $\widehat f:\mathbb R/\mathbb Z\to\mathbb C$ by
$$\widehat f(t)=\sum_{n\in\mathbb Z}f(n)e^{-2\pi int}.$$
Let $c_1,\dots,c_k\in\mathbb Z$. Let $A\subseteq\mathbb Z$ be a finite set. Show that
$$|\{(a_1,\dots,a_k)\in A^k:c_1a_1+\dots+c_ka_k=0\}|=\int_0^1\widehat{1_A}(c_1t)\widehat{1_A}(c_2t)\cdots\widehat{1_A}(c_kt)\,dt.$$

(b) Show that if a finite set $A$ of integers contains $\beta|A|^2$ solutions $(a,b,c)\in A^3$ to $a+2b=3c$, then it contains at least $\beta^2|A|^3$ solutions $(a,b,c,d)\in A^4$ to $a+b=c+d$.
:::
