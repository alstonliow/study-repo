<!-- Added 2026-12-09: examples after CLRS 3e (Figure 11.6, a two-level table for nine keys) in our own words. -->

::: {#exm-perfect-hashing-nine-keys .example name="A two-level table for nine keys" level="medium"}

*Problem:* Store the static set $K=\{10,22,37,40,52,60,70,72,75\}$ by two-level perfect hashing (@def-perfect-hashing). Use the first-level function $h(k)=((3k+42)\bmod101)\bmod9$, that is $p=101$, $m=9$, $a=3$, $b=42$. Find the buckets and the sizes of the second-level tables, and look up the key $75$.

*Solution:*

1. *First level.* Compute $(3k+42)\bmod101$ and reduce it mod $9$:

   | $k$ | $3k+42$ | $\bmod101$ | $\bmod9$ |
   |---|---|---|---|
   | $10$ | $72$ | $72$ | $0$ |
   | $22$ | $108$ | $7$ | $7$ |
   | $37$ | $153$ | $52$ | $7$ |
   | $40$ | $162$ | $61$ | $7$ |
   | $52$ | $198$ | $97$ | $7$ |
   | $60$ | $222$ | $20$ | $2$ |
   | $70$ | $252$ | $50$ | $5$ |
   | $72$ | $258$ | $56$ | $2$ |
   | $75$ | $267$ | $65$ | $2$ |

2. *Buckets.* Slot $0$ holds $\{10\}$, slot $2$ holds $\{60,72,75\}$, slot $5$ holds $\{70\}$ and slot $7$ holds $\{22,37,40,52\}$; the other slots are empty. The bucket sizes are $n_0=1$, $n_2=3$, $n_5=1$, $n_7=4$.

3. *Second level.* A bucket of size $n_j$ gets its own table of size $m_j=n_j^2$ with its own function $h_j(k)=((a_jk+b_j)\bmod101)\bmod m_j$, chosen so that it has no collision (@lem-birthday-perfect). The sizes are $m_0=1$, $m_2=9$, $m_5=1$ and $m_7=16$.

4. For bucket $2$ the parameters $a_2=10$, $b_2=18$ work: $60\mapsto(618\bmod101)\bmod9=12\bmod9=3$, $72\mapsto(738\bmod101)\bmod9=31\bmod9=4$ and $75\mapsto(768\bmod101)\bmod9=61\bmod9=7$. These are three different slots of the table of size $9$.

5. For bucket $7$ the parameters $a_7=23$, $b_7=88$ work with $m_7=16$: the keys $22,37,40,52$ go to the slots $9,14,3,8$, all different.

6. *Lookup of $75$.* Compute $h(75)=2$ and read the parameters of slot $2$, which are $(m_2,a_2,b_2)=(9,10,18)$; then $h_2(75)=7$, and slot $7$ of the secondary table holds $75$. Two hash evaluations and two reads, so the worst-case time is $O(1)$.

7. *Space.* The first level has $9$ slots, and the second-level tables have $1+9+1+16=27$ slots in all, so $36$ slots for $9$ keys. By @lem-sum-squares the total size of the second level is $O(n)$ in expectation for a randomly drawn $h$, so such sums stay linear however large $K$ is.

:::
