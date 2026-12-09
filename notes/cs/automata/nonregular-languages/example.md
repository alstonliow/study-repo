<!-- Added 2026-12-09: examples after Sipser 3e (Example 1.76, Example 1.77) in our own words. -->

::: {#exm-squares-nonregular .example name="Unary strings of square length" level="medium"}

*Problem:* Show that $D=\{1^{n^2}: n\ge0\}$ is not regular.

*Solution:*

1. Suppose $D$ is regular with pumping length $p$ (@thm-pumping-lemma-regular), and take $s=1^{p^2}\in D$, of length $p^2\ge p$ (assume $p\ge1$).

2. Let $s=xyz$ with $1\le|y|\le p$ and $|xy|\le p$ be any split given by the lemma. Then $xy^2z$ has length $p^2+|y|$.

3. The bounds $1\le|y|\le p$ give
$$
p^2<p^2+|y|\le p^2+p<p^2+2p+1=(p+1)^2 .
$$

4. So the length of $xy^2z$ lies strictly between the consecutive squares $p^2$ and $(p+1)^2$ and is not a square. Hence $xy^2z\notin D$, contradicting the lemma, and $D$ is not regular.

5. The idea: in a unary language the lengths of strings are the only data, and the gaps between consecutive squares grow, so adding a bounded block $y$ cannot reach the next square.

:::

::: {#exm-more-zeros-nonregular .example name="More 0s than 1s: pumping down" level="medium"}

*Problem:* Show that $E=\{0^i1^j: i>j\ge0\}$ is not regular.

*Solution:*

1. Suppose $E$ is regular with pumping length $p$. Try first $s=0^p1^p$: it is not in $E$ at all. Take instead $s=0^{p+1}1^p\in E$.

2. For any admissible split $s=xyz$ we have $|xy|\le p$, so $y=0^m$ with $m\ge1$ lies in the block of $0$'s.

3. Pumping up does not help: $xy^iz=0^{p+1+(i-1)m}1^p$ for $i\ge1$ is still in $E$, since there are still more $0$'s than $1$'s.

4. Pump down. For $i=0$ we get $xz=0^{p+1-m}1^p$, and as $m\ge1$ this has at most $p$ zeros and exactly $p$ ones. So $xz\notin E$, which contradicts the lemma.

5. Pumping down is the right tool whenever the language is closed under adding symbols of the pumped kind, as the "more" in the definition of $E$ makes it.

:::
