<!-- Added 2026-12-09: examples after CLRS 3e (Section 26.5, relabel-to-front) in our own words; the run was checked by a script. -->

::: {#exm-relabel-to-front-four-vertices .example name="Relabel-to-front on four vertices" level="medium"}

*Problem:* Run @def-relabel-to-front on the network of @exm-push-relabel-four-vertices ($c(s,a)=3$, $c(s,b)=2$, $c(a,b)=1$, $c(a,t)=1$, $c(b,t)=2$) with $L=\langle a,b\rangle$ and neighbour lists $a.N=\langle s,b,t\rangle$, $b.N=\langle s,a,t\rangle$.

*Solution:*

1. *Start.* $h(s)=4$, $h(a)=h(b)=0$, $e(a)=3$, $e(b)=2$. The scan is at $a$.

2. *Discharge $a$.* The pointer meets $s$ (uphill), $b$ and $t$ (height $0$, not one below $h(a)=0$), and runs off the list, so $a$ is relabelled to $1$ and the pointer resets. Now $(a,s)$ is still uphill, but $(a,b)$ and $(a,t)$ are admissible: push $1$ to $b$ and $1$ to $t$, both saturating. Only $(a,s)$ remains residual from $a$; after another pass $h(a)=5$ and one unit goes to $s$. Now $e(a)=0$.

3. $a$ was relabelled, so it moves to the front of $L$, which is unchanged: $L=\langle a,b\rangle$. The scan continues with $b$, whose excess is $e(b)=3$.

4. *Discharge $b$.* A relabel to $1$, a push of $2$ to $t$ (saturating), a relabel to $5$ and a push of $1$ to $s$ empty $b$: $e(b)=0$, $e(t)=3$, $e(s)=-3$.

5. $b$ was relabelled, so it moves to the front: $L=\langle b,a\rangle$. The scan continues after $b$, at $a$.

6. *Discharge $a$* finds $e(a)=0$ and returns at once; the scan passes the end of $L$ and stops.

7. The flow has value $3$ and the cut $(\{s,a,b\},\{t\})$ has capacity $3$, so it is maximum. The $9$ operations are the same as in the generic run; only the order was fixed by the list.

:::
