<!-- Added 2026-12-09: examples after CLRS 3e (Figures 32.1 and 32.4) in our own words. -->

::: {#exm-naive-matcher-acaabc .example name="Naive matcher on a short text" level="easy"}

*Problem:* Run the naive matcher (@prp-naive-string-matching) on the text $T=acaabc$ and the pattern $P=aab$. List the comparisons made at each shift and find all valid shifts (@def-string-matching).

*Solution:*

1. Here $n=6$ and $m=3$, so the shifts to try are $s=0,1,2,3$, that is $n-m+1=4$ of them.

2. Shift $s=0$: compare $P$ with $T[1..3]=aca$. The first characters agree ($a=a$), the second do not ($a\ne c$). That is $2$ comparisons, and $0$ is invalid.

3. Shift $s=1$: $T[2..4]=caa$. The first characters already differ ($a\ne c$). That is $1$ comparison, and $1$ is invalid.

4. Shift $s=2$: $T[3..5]=aab=P$. All $3$ characters agree, so $2$ is valid.

5. Shift $s=3$: $T[4..6]=abc$. The first characters agree, the second do not ($a\ne b$). That is $2$ comparisons, and $3$ is invalid.

6. The only valid shift is $s=2$, with $2+1+3+2=8$ comparisons in total. This is below the bound $(n-m+1)m=12$ of @prp-naive-string-matching, because most shifts fail early.

:::

::: {#exm-naive-matcher-abaa .example name="Counting the work of the naive matcher" level="medium"}

*Problem:* Let $T=abcabaabcabac$ and $P=abaa$. How many character comparisons does the naive matcher (@prp-naive-string-matching) make, and which shifts are valid?

*Solution:*

1. Here $n=13$ and $m=4$, so there are $n-m+1=10$ shifts, $s=0,\dots,9$. At each shift the matcher stops at the first mismatch, or after $4$ matches.

2. Shift by shift, with the window $T[s+1..s+4]$ and the number of comparisons:

| $s$ | window | comparisons | reason |
|---|---|---|---|
| 0 | $abca$ | 3 | $a,b$ agree; $c\ne a$ |
| 1 | $bcab$ | 1 | $b\ne a$ |
| 2 | $caba$ | 1 | $c\ne a$ |
| 3 | $abaa$ | 4 | all agree |
| 4 | $baab$ | 1 | $b\ne a$ |
| 5 | $aabc$ | 2 | $a$ agrees; $a\ne b$ |
| 6 | $abca$ | 3 | $a,b$ agree; $c\ne a$ |
| 7 | $bcab$ | 1 | $b\ne a$ |
| 8 | $caba$ | 1 | $c\ne a$ |
| 9 | $abac$ | 4 | $a,b,a$ agree; $c\ne a$ |

3. Adding the column gives $3+1+1+4+1+2+3+1+1+4=21$ comparisons, against the worst-case bound $10\cdot4=40$.

4. The only shift where all four characters agree is $s=3$, so $P$ occurs exactly once, at position $4$ of $T$. Shifts $0$ and $6$ both match $ab$ and fail on the third character, and the naive matcher forgets this when it moves on; the prefix function of @def-prefix-function is built to remember it.

:::
