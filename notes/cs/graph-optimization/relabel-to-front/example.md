<!-- Added 2026-12-09: examples after CLRS 3e (Section 26.5, relabel-to-front) in our own words. 2026-12-30: our own network, with vertices discharged several times; the run was checked by a script. -->

::: {#exm-relabel-to-front-four-vertices .example name="Relabel-to-front on four vertices" level="medium"}

*Problem:* Run @def-relabel-to-front on the network $c(s,a)=4$, $c(a,b)=3$, $c(a,t)=1$, $c(b,t)=2$. Start with $L=\langle b,a\rangle$. Each neighbour list is in the order $s,a,b,t$, so $a.N=\langle s,b,t\rangle$ and $b.N=\langle a,t\rangle$.

*Solution:*

1. *Start.* Saturate $(s,a)$: $e(a)=4$, $e(b)=e(t)=0$. Heights are $h(s)=4$ and $h(a)=h(b)=h(t)=0$.

2. *The calls of $\textsc{Discharge}$.* Each row shows the values after one operation. A call with no excess does nothing.

| call | operation | $h(a),h(b)$ | $e(a),e(b),e(t)$ |
|---|---|---|---|
| 1: $b$ | none | $0,0$ | $4,0,0$ |
| 2: $a$ | relabel $a$ | $1,0$ | $4,0,0$ |
| | push $a\to b$, $3$ | $1,0$ | $1,3,0$ |
| | push $a\to t$, $1$ | $1,0$ | $0,3,1$ |
| 3: $b$ | relabel $b$ | $1,1$ | $0,3,1$ |
| | push $b\to t$, $2$ | $1,1$ | $0,1,3$ |
| | relabel $b$ | $1,2$ | $0,1,3$ |
| | push $b\to a$, $1$ | $1,2$ | $1,0,3$ |
| 4: $a$ | relabel $a$ | $3,2$ | $1,0,3$ |
| | push $a\to b$, $1$ | $3,2$ | $0,1,3$ |
| 5: $b$ | relabel $b$ | $3,4$ | $0,1,3$ |
| | push $b\to a$, $1$ | $3,4$ | $1,0,3$ |
| 6: $a$ | relabel $a$ | $5,4$ | $1,0,3$ |
| | push $a\to s$, $1$ | $5,4$ | $0,0,3$ |
| 7: $b$ | none | $5,4$ | $0,0,3$ |

3. *The list.* Calls 2 to 6 each relabel their vertex, so that vertex moves to the front. After them $L$ is in turn $(a,b)$, $(b,a)$, $(a,b)$, $(b,a)$, $(a,b)$. So the next call is always on the other vertex. Call 7 relabels nothing, and the scan passes the end of $L$.

4. *The pointers.* Call 4 starts with $a.\mathrm{cur}=t$, where call 2 stopped. The edge $(a,t)$ is full, so the pointer runs off the list and $a$ is relabelled.

5. There are $13$ operations: $6$ relabels and $7$ pushes. The flow is $f(s,a)=3$, $f(a,b)=2$, $f(a,t)=1$, $f(b,t)=2$, of value $3$. The cut with sink side $\{t\}$ has capacity $1+2=3$, so the flow is maximum (@thm-max-flow-min-cut).

6. The one unit that cannot reach $t$ bounces between $a$ and $b$. The heights rise until $h(a)=5>h(s)=4$, and the unit returns to $s$. The heights stay within $2|V|-1=7$ (@lem-height-bound).

:::
