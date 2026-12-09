<!-- Added 2026-12-09: examples after CLRS 3e (Section 26.4, push and relabel) in our own words; the run was checked by a script. -->

::: {#exm-push-relabel-four-vertices .example name="Generic push-relabel on four vertices" level="medium"}

*Problem:* Run the generic push-relabel algorithm (@def-generic-push-relabel) on the network with vertices $s,a,b,t$ and capacities $c(s,a)=3$, $c(s,b)=2$, $c(a,b)=1$, $c(a,t)=1$, $c(b,t)=2$. Always treat $a$ before $b$, and within a vertex apply a push if one is possible, else a relabel.

*Solution:*

1. *Start.* $h(s)=4$, all other heights $0$. Saturate $(s,a)$ and $(s,b)$: $e(a)=3$, $e(b)=2$, $e(s)=-5$.

2. *Relabel $a$.* The residual edges out of $a$ go to $b$ and $t$ (height $0$) and back to $s$ (height $4$). None is downhill by exactly one, so $h(a)\leftarrow1+\min\{0,0,4\}=1$.

3. *Push $a\to b$ and $a\to t$.* Both residual capacities are $1$, so both pushes are saturating: $e(a)=1$, $e(b)=3$, $e(t)=1$.

4. *Relabel $a$ again.* Only the edge back to $s$ is still residual, so $h(a)\leftarrow1+4=5$. Push $a\to s$ with $d=\min\{1,3\}=1$, nonsaturating: $e(a)=0$, $e(s)=-4$. The unit that $a$ could not send on is returned.

5. *Vertex $b$* ($e(b)=3$). Its residual edges go to $t$ (height $0$), back to $a$ (height $5$) and back to $s$ (height $4$). Relabel $h(b)\leftarrow1+0=1$, then push $b\to t$ with $d=\min\{3,2\}=2$, saturating: $e(b)=1$, $e(t)=3$.

6. *Return the rest.* Now only the edges to $a$ and $s$ remain, so $h(b)\leftarrow1+4=5$ and push $b\to s$ with $d=1$: $e(b)=0$, $e(s)=-3$.

7. No vertex is overflowing, so the algorithm stops after $9$ operations ($4$ relabels, $5$ pushes). The final flow has $f(s,a)=2$, $f(s,b)=1$, so $|f|=3=e(t)$. It is maximum: the cut $(\{s,a,b\},\{t\})$ has capacity $c(a,t)+c(b,t)=3$ (@thm-max-flow-min-cut).

8. Final heights $h(a)=h(b)=5\ge|V|$ show how relabels above $|V|$ send excess back to the source, and they stay within the bound $2|V|-1=7$ of @lem-height-bound.

:::
