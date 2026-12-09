<!-- Added 2026-12-09: examples after CLRS 3e (Figure 32.5) in our own words. -->

::: {#exm-rabin-karp-31415 .example name="Rabin–Karp with decimal digits modulo 13" level="medium"}

*Problem:* Take $d=10$, $q=13$, the pattern $P=31415$ and the text $T=2359023141526739921$ ($n=19$, $m=5$). Run Rabin–Karp: compute the window residues with @prp-rolling-hash, and find the hits and the valid shifts.

*Solution:*

1. The pattern value is $p=31415$, and $31415=13\cdot2416+7$, so $p\bmod13=7$. Only windows with residue $7$ are hits.

2. The constant is $h=d^{m-1}\bmod q=10^4\bmod13$. Since $10^2=100\equiv9$, we get $10^4\equiv81\equiv3\pmod{13}$, so $h=3$.

3. The first window is $23590$. Reducing directly, $23590=13\cdot1814+8$, so $t_0\equiv8$.

4. Roll to the second window, dropping the digit $2$ and adding the digit $2$ (the sixth character of $T$ is $2$):
$$
t_1\equiv10\,(8-2\cdot3)+2=22\equiv9\pmod{13}.
$$
This agrees with $35902=13\cdot2761+9$.

5. Roll once more, dropping $3$ and adding $3$:
$$
t_2\equiv10\,(9-3\cdot3)+3=3\pmod{13},
$$
and $59023=13\cdot4540+3$ confirms it.

6. Continuing in the same way, the residues of the windows $s=0,1,\dots,14$ are
$$
8,\ 9,\ 3,\ 11,\ 0,\ 1,\ 7,\ 8,\ 4,\ 5,\ 10,\ 11,\ 7,\ 9,\ 11.
$$
Each is one rolling step, a constant number of operations on numbers below $dq=130$.

7. Two windows have residue $7$: the window at $s=6$ (digits $31415$) and the window at $s=12$ (digits $67399$).

8. Checking character by character, the window at $s=6$ equals $P$, so $6$ is valid. The window at $s=12$ is $67399\ne31415$, so it is a spurious hit, and it costs $m=5$ comparisons that turn out to be wasted.

9. So $P$ occurs exactly once, with shift $6$. With $q=13$ one expects about one in thirteen windows to be a spurious hit; here $1$ of $15$ was, in line with @prp-rabin-karp.

:::
