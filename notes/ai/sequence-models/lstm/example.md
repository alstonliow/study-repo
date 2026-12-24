<!-- Added 2026-12-25 (path stage 3): a run with numbers of our own, computed by a script. -->

::: {#exm-lstm-two-steps .example name="Two steps of an LSTM, forward and backward" level="medium"}

*Problem:* An LSTM with $m=d=1$ (@def-lstm) has

$$
\begin{gathered}
W=\begin{pmatrix}1&1\\-1&1\\1&0\\2&1\end{pmatrix},\\
\mathbf{b}=(0,1,0,0),
\end{gathered}
$$

with rows in the order $i,f,o,g$ and $\mathbf{z}_t=(h_{t-1},x_t)$. Take $x=(1,-1)$, $h_0=c_0=0$ and $L=h_1+h_2$, so that $u_t=1$. Run the forward and backward pass (@prp-lstm-backward).

*Solution:*

1. Forward:

| quantity | $t=1$ | $t=2$ |
|---|---|---|
| $\mathbf{z}_t$ | (0, 1) | (0.2528, −1) |
| $i$ before $\sigma$ | 1 | −0.7472 |
| $f$ before $\sigma$ | 2 | −0.2528 |
| $o$ before $\sigma$ | 0 | 0.2528 |
| $g$ before $\tanh$ | 1 | −0.4944 |
| $i_t$ | 0.7311 | 0.3214 |
| $f_t$ | 0.8808 | 0.4371 |
| $o_t$ | 0.5 | 0.5629 |
| $g_t$ | 0.7616 | −0.4577 |
| $c_t$ | 0.5568 | 0.09626 |
| $h_t$ | 0.2528 | 0.05401 |

So $L=0.3068$.

2. Backward, from $t=2$ to $t=1$, starting with $d_h=d_c=0$:

| quantity | $t=2$ | $t=1$ |
|---|---|---|
| $d_h$ after adding $u_t$ | 1 | 1.175 |
| $d_c$ after adding | 0.5577 | 0.6811 |
| $\delta_i$ | −0.05568 | 0.102 |
| $\delta_f$ | 0.0764 | 0 |
| $\delta_o$ | 0.02361 | 0.1485 |
| $\delta_g$ | 0.1417 | 0.2091 |
| new $d_h$, from $W^{\mathsf T}\boldsymbol\delta$ | 0.1749 | 0.6687 |
| $dx_t$, from $W^{\mathsf T}\boldsymbol\delta$ | 0.1624 | 0.3111 |
| new $d_c=d_c\,f_t$ | 0.2438 | 0.5999 |

3. $\delta_f=0$ at $t=1$ because $c_0=0$. The gradients of the initial states are $\partial L/\partial h_0=0.6687$ and $\partial L/\partial c_0=0.5999$.

4. Adding $\boldsymbol\delta\mathbf{z}_t^{\mathsf T}$ and $\boldsymbol\delta$ over both steps:

$$
\begin{aligned}
dW&=\begin{pmatrix}-0.01407&0.1577\\0.01931&-0.0764\\0.005969&0.1249\\0.03582&0.06741\end{pmatrix},\\
d\mathbf{b}&=\begin{pmatrix}0.04631\\0.0764\\0.1721\\0.3508\end{pmatrix}.
\end{aligned}
$$

:::
