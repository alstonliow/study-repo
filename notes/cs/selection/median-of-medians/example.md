<!-- Added 2026-12-09: examples after CLRS 3e (Section 9.3, how many items the pivot discards) in our own words. -->

::: {#exm-mom-counting-bound .example name="How many items the pivot discards" level="medium"}

*Problem:* In @def-median-of-medians let $x$ be the median of the medians of the groups of $5$. (a) For $n=55$, count the items guaranteed to be at least $x$, and bound the size of the larger side. (b) Check the bound $\frac{3n}{10}-6$ of @thm-median-of-medians for $n=140$, and the total size of the two recursive calls.

*Solution:*

1. *(a) The groups.* There are $\lceil55/5\rceil=11$ groups, all complete, and $x$ is the median of $11$ medians, so $5$ medians are larger than $x$ and $5$ are smaller. Together with the group of $x$ itself, $6$ groups have a median at least $x$.

2. In each of these $6$ groups, the median and the two items above it in the sorted group are at least $x$: that is $3$ items. So at least $6\cdot3=18$ items are at least $x$, one of which is $x$ itself. The same holds for the $6$ groups with a median at most $x$.

3. Hence at most $55-18=37$ items are smaller than $x$, and at most $37$ are larger. The recursion continues in the side that contains the rank $i$, which has at most $37$ items, so the call on $B$ or $C$ costs $T(37)$ at most.

4. *The general formula* counts a little less, to cover the incomplete last group and the group of $x$: $3\bigl(\lceil\frac12\lceil\frac n5\rceil\rceil-2\bigr)=3(6-2)=12$ items at least $x$ for $n=55$. Indeed $12\ge\frac{3\cdot55}{10}-6=10.5$ and $12\le18$, so the formula is safe but not tight.

5. *(b) $n=140$.* There are $28$ groups, and $14$ of them have a median at least $x$. The formula gives $3(14-2)=36=\frac{3\cdot140}{10}-6$. So each side has at most $140-36=104=\frac{7\cdot140}{10}+6$ items.

6. The two recursive calls are one on the $\lceil140/5\rceil=28$ medians, plus one on at most $104$ items, together $28+104=132<140$ items, which is $\frac{132}{140}\approx0.94$ of the input. In general the sizes $\frac n5+\frac{7n}{10}=\frac{9n}{10}$ add up to less than $n$, and this is what makes the work per level of the recursion shrink geometrically: with $O(n)$ work for the groups and the partition, the total is at most $an(1+\frac9{10}+(\frac9{10})^2+\cdots)=10an$ when additive constants are ignored.

7. With groups of $5$ the fractions $\frac15$ and $\frac7{10}$ leave room, $\frac15+\frac7{10}<1$; this margin is what the substitution in the proof of the theorem uses.

:::
