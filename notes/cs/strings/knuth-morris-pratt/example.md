<!-- Added 2026-12-09: examples after CLRS 3e (Figures 32.10 and 32.11) in our own words. -->

::: {#exm-prefix-function-ababaca .example name="Prefix function of ababaca" level="medium"}

*Problem:* Compute the prefix function $\pi$ (@def-prefix-function) of $P=ababaca$ with the loop described after @lem-prefix-function-iteration, and list all borders of $P_5$ by @lem-prefix-function-iteration.

*Solution:*

1. Set $\pi(1)=0$ and $k=0$.

2. $q=2$: $P[k+1]=P[1]=a\ne b=P[2]$ and $k=0$, so $\pi(2)=0$.

3. $q=3$: $P[1]=a=P[3]$, so $k=1$ and $\pi(3)=1$.

4. $q=4$: $P[k+1]=P[2]=b=P[4]$, so $k=2$ and $\pi(4)=2$.

5. $q=5$: $P[3]=a=P[5]$, so $k=3$ and $\pi(5)=3$. Indeed $aba$ is the longest proper prefix of $ababa$ that is also a suffix.

6. $q=6$: $P[k+1]=P[4]=b\ne c=P[6]$, so fall back $k\gets\pi(3)=1$. Now $P[2]=b\ne c$, so fall back $k\gets\pi(1)=0$. Now $k=0$ and $P[1]=a\ne c$, so $\pi(6)=0$.

7. $q=7$: $P[1]=a=P[7]$, so $k=1$ and $\pi(7)=1$.

8. The table is
$$
\begin{array}{c|ccccccc}
q&1&2&3&4&5&6&7\\\hline
P[q]&a&b&a&b&a&c&a\\
\pi(q)&0&0&1&2&3&0&1
\end{array}
$$

9. Borders of $P_5=ababa$: $\pi(5)=3$, then $\pi(3)=1$, then $\pi(1)=0$. So the lengths $k<5$ with $P_k\sqsupset P_5$ are $3$ and $1$ (and $0$): the borders are $aba$ and $a$, and $ab$ and $abab$ are not suffixes. In step 6 the fall-back chain $3\to1\to0$ just walked this list.

:::

::: {#exm-kmp-ababaca .example name="KMP on abababacaba" level="medium"}

*Problem:* Run the KMP matcher on $T=abababacaba$ with $P=ababaca$, using $\pi$ from @exm-prefix-function-ababaca. Track $q$ and count the fall-backs.

*Solution:*

1. Start with $q=0$. Reading $T[1..5]=ababa$ matches $P[1..5]$ one character at a time, so $q=5$.

2. $T[6]=b$ but $P[q+1]=P[6]=c$. The mismatch triggers a fall-back: $q\gets\pi(5)=3$. Now $P[4]=b=T[6]$, so the match extends and $q=4$. One fall-back, and $T$ was not re-read: the matcher keeps the border $aba$ already known to lie under $T[4..6]$.

3. $T[7]=a=P[5]$, so $q=5$. $T[8]=c=P[6]$, so $q=6$. $T[9]=a=P[7]$, so $q=7=m$.

4. Since $q=m$, report the shift $i-m=9-7=2$, and set $q\gets\pi(7)=1$.

5. $T[10]=b=P[2]$, so $q=2$. $T[11]=a=P[3]$, so $q=3$. The text ends.

6. The values of $q$ after each character are $1,2,3,4,5,4,5,6,7,2,3$, the same as the states of the automaton in @thm-string-matching-automaton, as the proof of @thm-kmp says. The matcher read each of the $11$ characters once and made $1$ fall-back, plus the reset after the full match, in line with the potential argument: $q$ rose $11$ times and fell by $2$ at the mismatch and by $6$ at the reset.

:::

::: {#exm-knuth-morris-pratt-uses .example name="Periods, separator and prefix counts" level="medium"}

*Problem:* For $P=abacaba$ find the periods and count the occurrences of every prefix of $P$ in $P$. Then find $aba$ in $T=ababa$ with a separator.

*Solution:*

1. The prefix function of $abacaba$ is $\pi=0,0,1,0,1,2,3$.

2. The borders of $P$ are $\pi(7)=3$ and $\pi(3)=1$, then $0$. By @prp-period-border the periods are $7-3=4$ and $7-1=6$, and also $7$.

3. Prefix counts: start with $c[k]=1$ and go from $k=7$ down to $1$ (@prp-prefix-occurrences). Steps with $\pi(k)=0$ change nothing.

| step | $c[1]$ | $c[2]$ | $c[3]$ | $c[4]$ | $c[5]$ | $c[6]$ | $c[7]$ |
|-------------|--|--|--|--|--|--|--|
| start | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| $k=7$, to $c[3]$ | 1 | 1 | 2 | 1 | 1 | 1 | 1 |
| $k=6$, to $c[2]$ | 1 | 2 | 2 | 1 | 1 | 1 | 1 |
| $k=5$, to $c[1]$ | 2 | 2 | 2 | 1 | 1 | 1 | 1 |
| $k=3$, to $c[1]$ | 4 | 2 | 2 | 1 | 1 | 1 | 1 |

4. So $a$ occurs $4$ times, $ab$ and $aba$ twice, and every longer prefix once.

5. Separator: for $S=aba\#ababa$ the prefix function is

| $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|------|--|--|--|--|--|--|--|--|--|
| $S[i]$ | a | b | a | # | a | b | a | b | a |
| $\pi(i)$ | 0 | 0 | 1 | 0 | 1 | 2 | 3 | 2 | 3 |

6. With $m=3$, $\pi(i)=3$ and $i>4$ at $i=7$ and $i=9$: the valid shifts are $7-7=0$ and $9-7=2$.

:::
