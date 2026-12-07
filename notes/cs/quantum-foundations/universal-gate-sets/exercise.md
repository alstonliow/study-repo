::: {.problem #prob-dewolfqc-2-q4 origin="external" source="dewolfqc-2-q4"}
Show that every 1-qubit unitary with *real* entries can be written as a rotation matrix, possibly preceded and followed by $Z$-gates.  More precisely, show that for every $2\times 2$ real unitary $U$, there exist  
signs $s_1,s_2,s_3\in\{1,-1\}$ and angle $\theta\in[0,\pi/2]$ such that
$$
U=s_1\left(\begin{array}{rr}1 & 0\\ 0 & s_2\end{array}\right)\left(\begin{array}{rr}\cos(\theta) & -\sin(\theta)\\ \sin(\theta)& \cos(\theta)\end{array}\right)\left(\begin{array}{rr}1 & 0\\ 0 & s_3\end{array}\right).
$$
:::

::: {.problem #prob-dewolfqc-2-q5 origin="external" source="dewolfqc-2-q5"}
Show that for every 1-qubit unitary $U$ there exist angles $\alpha,\beta,\gamma\in[0,2\pi)$ and $\theta\in[0,\pi/2]$ such that
$$
U=e^{i\alpha}\left(\begin{array}{rr}1 & 0\\ 0 & e^{i\beta}\end{array}\right)\left(\begin{array}{rr}\cos(\theta) & -\sin(\theta)\\ \sin(\theta)& \cos(\theta)\end{array}\right)\left(\begin{array}{rr}1 & 0\\ 0 & e^{i\gamma}\end{array}\right).
$$
:::
