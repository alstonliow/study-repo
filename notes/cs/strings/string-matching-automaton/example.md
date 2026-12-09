<!-- Added 2026-12-09: examples after CLRS 3e (Figure 32.7) in our own words. -->

::: {#exm-automaton-ababaca .example name="Running the automaton for ababaca" level="medium"}

*Problem:* Let $P=ababaca$ ($m=7$) over $\{a,b,c\}$. Compute some transitions of its string-matching automaton from the suffix function (@def-suffix-function), then run it on $T=abababacaba$ and find the valid shifts.

*Solution:*

1. Compute $\delta(5,b)=\sigma(P_5b)=\sigma(ababab)$. A prefix of $P$ that is a suffix of $ababab$ must end in $b$, so it is $P_k$ with $P[k]=b$, that is $k\in\{2,4\}$ (or $k=0$). The suffix of length $4$ is $abab=P_4$, so $\delta(5,b)=4$.

2. Compute $\delta(7,a)=\sigma(P_7a)=\sigma(ababacaa)$. No nonempty prefix of $P$ other than $a$ is a suffix of it, and $a$ is, so $\delta(7,a)=1$. Similarly $\delta(7,b)=\sigma(ababacab)=2$, since $ab$ is a prefix of $P$ and a suffix of the string.

3. Now run the automaton on $T=abababacaba$. The state after reading $T_i$ is $\sigma(T_i)$ by @thm-string-matching-automaton, so each step uses one transition. Start in state $0$.

4. Reading $a,b,a,b,a$ follows the forward edges: states $1,2,3,4,5$.

5. Read $T[6]=b$ in state $5$: $\delta(5,b)=4$ by step 1. The automaton falls back from $5$ to $4$, because $ababab$ ends with $abab$.

6. Read $T[7]=a$ in state $4$: forward edge, state $5$. Read $T[8]=c$: forward, state $6$. Read $T[9]=a$: forward, state $7$.

7. State $7=m$ is reached after $T[9]$, so the shift $9-7=2$ is valid: $T[3..9]=ababaca=P$.

8. Read $T[10]=b$ in state $7$: $\delta(7,b)=2$ by step 2. Read $T[11]=a$: forward from $2$ to $3$.

9. The sequence of states is
$$
1,2,3,4,5,4,5,6,7,2,3.
$$
The automaton reports one occurrence, with shift $2$, after $11$ table look-ups, one per text character.

:::
