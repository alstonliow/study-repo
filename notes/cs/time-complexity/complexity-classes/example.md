<!-- Added 2026-12-09: examples after CLRS 3e (Figures 34.8 and 34.10, circuit satisfiability) in our own words. -->

::: {#exm-circuit-satisfiability .example name="A circuit as an NP verifier" level="medium"}

*Problem:* A circuit has inputs $x_1,x_2,x_3$ and gates $x_4=\lnot x_3$, $x_5=x_1\lor x_2$, $x_6=\lnot x_4$, $x_7=x_1\land x_2\land x_4$, $x_8=x_5\lor x_6$, $x_9=x_6\lor x_7$ and output $x_{10}=x_7\land x_8\land x_9$. Show that deciding whether some input makes the output $1$ is in $\mathrm{NP}$ (@def-np), and find how many inputs do.

*Solution:*

1. The certificate is an assignment to the three inputs, a bit string of length $3$. In general its length is the number of inputs, at most the size of the circuit, so it is polynomial in the input size.

2. The verifier evaluates the gates in topological order, one step per gate, and accepts when the output is $1$. This takes time linear in the size of the circuit. If no input makes the output $1$, then no certificate is accepted, so the conditions of @def-np hold.

3. Try the certificate $(x_1,x_2,x_3)=(1,1,0)$. Then $x_4=\lnot0=1$, $x_5=1\lor1=1$, $x_6=\lnot1=0$, $x_7=1\land1\land1=1$, $x_8=1\lor0=1$, $x_9=0\lor1=1$, and $x_{10}=1\land1\land1=1$. The verifier accepts.

4. Count all the satisfying inputs. The output needs $x_7=1$, which needs $x_1=x_2=1$ and $x_4=1$, that is $x_3=0$. So only $(1,1,0)$ can work, and it does by step 3. The circuit has exactly one satisfying input out of $2^3=8$.

5. Trying all $2^n$ inputs is exponential, which is why the problem is not known to be in $\mathrm P$. It is NP-complete (Cook–Levin), and the next example uses it as the source of a reduction in the sense of @def-polynomial-reduction.

:::

::: {#exm-circuit-sat-to-formula-sat .example name="Reducing circuit satisfiability to formula satisfiability" level="hard"}

*Problem:* Reduce the circuit of @exm-circuit-satisfiability to a Boolean formula that is satisfiable exactly when the circuit is, in time polynomial in the circuit size.

*Solution:*

1. Substituting each gate's formula into the gates that use it is not polynomial: a wire that feeds two gates gets its formula copied twice, and in a deep circuit the copies multiply, so the formula can grow exponentially.

2. Instead, give every wire its own variable $x_1,\dots,x_{10}$, and write one small clause per gate saying that the gate's output variable equals its function of the input variables:
$$
\begin{aligned}
\varphi={}&x_{10}\land(x_4\leftrightarrow\lnot x_3)\land(x_5\leftrightarrow x_1\lor x_2)\land(x_6\leftrightarrow\lnot x_4)\\
&\land(x_7\leftrightarrow x_1\land x_2\land x_4)\land(x_8\leftrightarrow x_5\lor x_6)\\
&\land(x_9\leftrightarrow x_6\lor x_7)\land(x_{10}\leftrightarrow x_7\land x_8\land x_9).
\end{aligned}
$$
The first conjunct $x_{10}$ demands that the output is $1$.

3. Each gate contributes a clause of constant size, so $\varphi$ has size linear in the circuit, and is built in polynomial time.

4. *Circuit satisfiable $\Rightarrow$ formula satisfiable.* Give every variable the value on its wire when the circuit runs on the satisfying input $(1,1,0)$: $x_4=1$, $x_5=1$, $x_6=0$, $x_7=1$, $x_8=1$, $x_9=1$, $x_{10}=1$. Each gate clause is true because the wire values follow the gates, and $x_{10}=1$. So $\varphi$ is true.

5. *Formula satisfiable $\Rightarrow$ circuit satisfiable.* The gate clauses force each $x_i$ to equal its gate applied to earlier variables, so, going through the gates in order, the variables are exactly the wire values for the inputs $x_1,x_2,x_3$. The conjunct $x_{10}$ then says the circuit outputs $1$ on that input.

6. So the circuit has a satisfying input if and only if $\varphi$ has a satisfying assignment, and this is a polynomial reduction. Since circuit satisfiability is NP-hard, so is formula satisfiability (@prp-np-complete-consequences).

:::
