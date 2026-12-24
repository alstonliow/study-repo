<!-- Added 2026-12-24: our own runs on the data of exm-linear-regression-1; numbers computed with a script (double precision), shown to 4 significant digits. -->

::: {#exm-gradient-descent-run .example name="Gradient descent, step by step"}

*Problem:* fit $f(x)=wx+b$ to $(1,4)$, $(2,6)$, $(4,7)$ with $F(w,b)=\frac13\sum_i(wx_i+b-y_i)^2$, starting from $(w,b)=(0,1)$. The minimum is $F=\frac3{14}\approx0.2143$ at $(\frac{13}{14},\frac72)$.

*Solution:* each step uses $\partial F/\partial w=\frac23\sum_ir_ix_i$ and $\partial F/\partial b=\frac23\sum_ir_i$ with $r_i=wx_i+b-y_i$.

1. *$\eta=0.05$.* The loss falls fast at first and then creeps along the valley; after $200$ steps it is $0.2146$.

| $t$ | $w$ | $b$ | $F$ | $\partial F/\partial w$ | $\partial F/\partial b$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 23.33 | −24.67 | −9.333 |
| 1 | 1.233 | 1.467 | 2.107 | −5.222 | −2.644 |
| 2 | 1.494 | 1.599 | 1.050 | −0.9496 | −1.161 |
| 3 | 1.542 | 1.657 | 0.9691 | −0.01388 | −0.8238 |
| 4 | 1.543 | 1.698 | 0.9370 | 0.1880 | −0.7381 |
| 5 | 1.533 | 1.735 | 0.9084 | 0.2286 | −0.7082 |
| 10 | 1.476 | 1.904 | 0.7817 | 0.2183 | −0.6364 |
| 100 | 1.018 | 3.240 | 0.2294 | 0.03563 | −0.1038 |

2. *$\eta=0.14$*, above $2/L\approx0.128$ with $L\approx15.6$: each step overshoots by more than the last.

| $t$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $w$ | 0 | 3.453 | −0.7156 | 4.146 | −1.682 | 5.152 |
| $F$ | 23.33 | 32.20 | 44.68 | 62.22 | 86.85 | 121.4 |

3. *Standardised input.* The mean of $x$ is $\frac73$ and its standard deviation $\sqrt{14}/3\approx1.247$ (dividing by $N=3$), so $z=(-1.069,-0.2673,1.336)$. In $(w_z,b)$ the Hessian is twice the identity: the valley has become a round bowl. With $\eta=0.25$ the distance to the minimum $(w_z,b)=(1.158,5.667)$ halves at every step, and $\eta=0.5$ reaches it in one step.

| $t$ | 0 | 1 | 2 | 3 | 6 |
|---|---|---|---|---|---|
| $w_z$ | 0 | 0.5791 | 0.8686 | 1.013 | 1.140 |
| $b$ | 1 | 3.333 | 4.500 | 5.083 | 5.594 |
| $F$ | 23.33 | 5.994 | 1.659 | 0.5755 | 0.2199 |

Back on the original input, $w=w_z/1.247$ and $b_{\text{orig}}=b-w_z\cdot\frac73/1.247$; at the minimum this gives $(\frac{13}{14},\frac72)$ again.

4. *SGD* on $z$, one example per step, $\eta_e=0.25/(1+e)$, from $(0,1)$. Instead of a random shuffle, take the order $3,1,2$ in epoch $0$ and $2,3,1$ in epoch $1$, so that a program can be compared. A step with example $i$ is $w_z\gets w_z-2\eta rz_i$, $b\gets b-2\eta r$ with $r=w_zz_i+b-y_i$; $F$ is the loss on all three examples afterwards.

| step | $\eta$ | $i$ | $r$ | $w_z$ | $b$ | $F$ |
|---|---|---|---|---|---|---|
| 1 | 0.25 | 3 | −6 | 4.009 | 4 | 11.12 |
| 2 | 0.25 | 1 | −4.286 | 1.718 | 6.143 | 0.7546 |
| 3 | 0.25 | 2 | −0.3163 | 1.676 | 6.301 | 0.8847 |
| 4 | 0.125 | 2 | −0.1469 | 1.666 | 6.338 | 0.9226 |
| 5 | 0.125 | 3 | 1.564 | 1.144 | 5.947 | 0.2929 |
| 6 | 0.125 | 1 | 0.7243 | 1.337 | 5.766 | 0.2561 |

Steps 3 and 4 raise the loss: one example alone does not know the best direction for all three.

:::
