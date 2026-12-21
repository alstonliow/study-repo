<!-- Added 2026-12-22 for the animation of the iteration: a graph with a loop, so that the first pass is not final. Our own graph and wording. -->

::: {#exm-dominator-iterative .example name="Dominators by iteration on a graph with a loop" level="medium"}

*Problem:* The graph has the root $r$ and the edges $r\to a$, $r\to b$, $a\to b$, $a\to e$, $b\to c$, $c\to e$, $e\to c$, $e\to d$, $d\to f$. Find the immediate dominators with @prp-dominator-iterative.

*Solution:*

1. *Reverse postorder.* A depth-first search from $r$ trying the edges in this order visits $r,a,b,c,e,d,f$ and finishes $f,d,e,c,b,a,r$. Reverse postorder is $r,a,b,c,e,d,f$, with the numbers $0,1,\dots,6$. Set $\operatorname{idom}(r)=r$.

2. *Pass 1.* Vertex $a$ has the predecessor $r$ only: $\operatorname{idom}(a)=r$. Vertex $b$ has the predecessors $r$ and $a$; the walk from $a$ and $r$ climbs $a\to r$ and meets at $r$, so $\operatorname{idom}(b)=r$. Vertex $c$ has the predecessors $b$ and $e$, but $e$ has no value yet: only $b$ counts, so $\operatorname{idom}(c)=b$, which is wrong. Vertex $e$ has the predecessors $a$ and $c$: starting from $c$ and $a$, the finger at $c$ (number $3$) climbs to $b$ (number $2$), then to $r$, and the finger at $a$ (number $1$) climbs to $r$; they meet at $r$, so $\operatorname{idom}(e)=r$. Then $\operatorname{idom}(d)=e$ and $\operatorname{idom}(f)=d$. Six values were set, so another pass is needed.

3. *Pass 2.* Now $e$ has a value, and $c$ has the predecessors $b$ and $e$: the fingers at $e$ (number $4$) and $b$ (number $2$) climb to $r$ and meet there, so $\operatorname{idom}(c)=r$, a change. All other values stay: $a,b,e$ have $r$, $d$ has $e$, $f$ has $d$.

4. *Pass 3.* Nothing changes, so the iteration stops (this is the only way to know that the values are final).

5. *Dominator tree.* $r$ has the children $a,b,c,e$; $e$ has the child $d$; $d$ has the child $f$. Every route from $r$ to $f$ passes $e$ and $d$, so besides $r$ and $f$ these two are the critical vertices for $f$.

:::
