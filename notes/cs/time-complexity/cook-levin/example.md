<!-- Added 2026-12-09: own examples of the reduction and the tableau windows, in the style of Sipser 3e Chapter 7 (no matching book Example). -->

::: {#exm-sat-clique-instance .example name="The 3SAT to CLIQUE construction on two small formulas" level="easy"}

*Problem:* Apply the reduction of @thm-3sat-clique to $\phi_1=(x\vee y\vee z)\wedge(\bar x\vee\bar y\vee z)$ and to $\phi_2=(x\vee x\vee x)\wedge(\bar x\vee\bar x\vee\bar x)$.

*Solution:*

1. *Graph for $\phi_1$.* There are $k=2$ clauses, so $G_1$ has two triples of nodes, one node per literal occurrence: $x_1,y_1,z_1$ for the first clause and $\bar x_2,\bar y_2,z_2$ for the second. There are no edges inside a triple.

2. *Edges between the triples.* Join $u_1$ to $v_2$ unless they are contradictory. The only contradictory pairs are $x_1\bar x_2$ and $y_1\bar y_2$. So $G_1$ has $9-2=7$ edges between the triples.

3. *A $2$-clique.* The pair $z_1,z_2$ is joined: the literals agree, so they are not contradictory. Reading it back gives $z=1$, which satisfies both clauses (@thm-3sat-clique, step 4). Indeed $\phi_1$ is satisfiable.

4. *Graph for $\phi_2$.* Each triple consists of three copies of one literal, $x$ in the first triple and $\bar x$ in the second. Every cross pair is contradictory, so $G_2$ has no edges at all, hence no $2$-clique.

5. *Check.* $\phi_2$ asks for $x$ and $\bar x$ to be both true, so it is unsatisfiable, matching the absence of a $2$-clique.

:::

::: {#exm-tableau-windows .example name="Legal and illegal windows in a tableau" level="medium"}

*Problem:* Let $N$ have a single transition $\delta(q_0,a)=\{(q_2,b,R)\}$ (read $a$ in state $q_0$, write $b$, move right, enter $q_2$). Decide which $2\times3$ windows are legal in the tableau of @thm-cook-levin.

*Solution:*

1. *The move on a row.* A configuration $u\,q_0\,a\,v$ becomes $u\,b\,q_2\,v$ after one step. Take the rows $x\,q_0\,a\,c$ and $x\,b\,q_2\,c$, where $x,c$ are tape symbols.

2. *Windows that see the head.* The window with top row $(x,q_0,a)$ and bottom row $(x,b,q_2)$ is legal: it shows exactly the effect of the transition. The window over the next three columns has top $(q_0,a,c)$ and bottom $(b,q_2,c)$, also legal.

3. *Windows far from the head.* A window whose top row contains no state symbol must have the same bottom row: $(x,y,z)$ over $(x,y,z)$ is legal; $(x,y,z)$ over $(x,w,z)$ with $w\ne y$ is illegal, because the tape changes only where the head is.

4. *Wrong moves.* The window $(x,q_0,a)$ over $(x,q_2,b)$ would be a move to the left; it is illegal since $N$ has no such transition. Likewise $(x,q_0,a)$ over $(x,b,a)$ forgets to move the head and is illegal.

5. *In the formula.* For each window position the six cell variables are plugged into an OR over the finitely many legal windows. The legal set consists of the windows above, the windows that copy three symbols down, and the analogous windows with the head at the left or right border of the window.

:::
