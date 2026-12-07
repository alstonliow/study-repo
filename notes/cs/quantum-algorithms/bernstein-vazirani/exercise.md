::: {.problem #prob-dewolfqc-2-q14 origin="external" source="dewolfqc-2-q14"}
Let $N=2^n$. A *parity query* to input $x\in\{0,1\}^N$ corresponds to the $(N+1)$-qubit unitary map $Q_x:|y,b\rangle\mapsto |y,b\oplus(x\cdot y)\rangle$, where $x\cdot y=\sum_{i=0}^{N-1}x_iy_i$ mod 2. For a fixed function $f:\{0,1\}^N\rightarrow\{0,1\}$, give a quantum algorithm that computes $f(x)$ using only one such query (i.e., one application of $Q_x$), and as many elementary gates as you want. You do not need to give the circuit in full detail, an informal description of the algorithm is good enough.
:::
