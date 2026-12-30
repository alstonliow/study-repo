<!-- Added 2026-12-29 (path stage 7), our own numbers, computed by a program written from the note. -->

::: {#exm-transformer-lm-components-run .example name="One layer with numbers" level="medium"}

*Problem:* Compute (a) the RMSNorm of $(3,-4,0,5)$ with gain $(1,1,2,0.5)$; (b) a SwiGLU network; (c) causal attention with RoPE for one head; (d) a whole layer and its loss.

*Solution:* All numbers have four significant digits, and $\varepsilon=10^{-5}$.

1. *(a)* $\operatorname{RMS}=\sqrt{50/4+10^{-5}}=3.536$, and the output is $(0.8485,-1.131,0,0.7071)$.

2. *(b)* Let $x=(1,2)$ and
$$W_1=\begin{pmatrix}1&0\\0&1\\1&-1\end{pmatrix},\quad W_3=\begin{pmatrix}1&1\\0&2\\1&0\end{pmatrix},\quad W_2=\begin{pmatrix}1&0&1\\0&1&-1\end{pmatrix}.$$
Then $W_1x=(1,2,-1)$, and SiLU gives $(0.7311,1.762,-0.2689)$. With $W_3x=(3,4,1)$ the product is $(2.193,7.046,-0.2689)$, and $W_2$ maps it to $(1.924,7.315)$.

3. *(c)* Let $d_h=4$, $\Theta=100$, and let the queries, keys and values all be the rows $(1,0,1,0)$, $(0,1,0,1)$, $(1,1,0,0)$ at the positions $0,1,2$. The angles are $(0,0)$, $(1,0.1)$ and $(2,0.2)$. The rotated queries and keys are

    | position | rotated row |
    |---|---|
    | 0 | $1,\ 0,\ 1,\ 0$ |
    | 1 | $-0.8415,\ 0.5403,\ -0.09983,\ 0.9950$ |
    | 2 | $-1.325,\ 0.4932,\ 0,\ 0$ |

    Scores are divided by $\sqrt4=2$. The weights and outputs are

    | position | weights | output |
    |---|---|---|
    | 0 | $1,\ 0,\ 0$ | $1,\ 0,\ 1,\ 0$ |
    | 1 | $0.1868,\ 0.8132,\ 0$ | $0.1868,\ 0.8132,\ 0.1868,\ 0.8132$ |
    | 2 | $0.09857,\ 0.3816,\ 0.5198$ | $0.6184,\ 0.9014,\ 0.09857,\ 0.3816$ |

    Without the rotation the weights of position 1 would be $0.2689,\ 0.7311,\ 0$.

4. *(d)* Now $X$ consists of the three rows of (c). There is one head with $W_Q=W_K=W_V=W_O=I$, and all gains are $1$. In the SwiGLU network $W_1$ picks the coordinates 1 and 2, $W_3$ picks 3 and 4, and $W_2$ maps $(a,b)$ to $(a,b,a,b)$. First the attention:

    | position | $Y=\operatorname{RMSNorm}(X)$ | weights |
    |---|---|---|
    | 0 | $1.414,\ 0,\ 1.414,\ 0$ | $1,\ 0,\ 0$ |
    | 1 | $0,\ 1.414,\ 0,\ 1.414$ | $0.05015,\ 0.9498,\ 0$ |
    | 2 | $1.414,\ 1.414,\ 0,\ 0$ | $0.02283,\ 0.3422,\ 0.6350$ |

    The values are the rows of $Y$. The residual stream after the attention, and then after the feed-forward network:

    | position | $X$ + attention | + feed-forward network |
    |---|---|---|
    | 0 | $2.414,\ 0,\ 2.414,\ 0$ | $4.023,\ 0,\ 4.023,\ 0$ |
    | 1 | $0.07092,\ 2.343,\ 0.07092,\ 2.343$ | $0.07186,\ 3.950,\ 0.07186,\ 3.950$ |
    | 2 | $1.930,\ 2.382,\ 0.03229,\ 0.4839$ | $1.950,\ 2.776,\ 0.05238,\ 0.8776$ |

5. *The loss of (d).* After the last RMSNorm, let the output matrix keep the first three coordinates as logits, so $V=3$, and let the targets be $1,2,0$ (the vocabulary is counted from $0$):

    | position | logits | probabilities | loss |
    |---|---|---|---|
    | 0 | $1.414,\ 0,\ 1.414$ | $0.4458,\ 0.1084,\ 0.4458$ | $2.222$ |
    | 1 | $0.02572,\ 1.414,\ 0.02572$ | $0.1664,\ 0.6671,\ 0.1664$ | $1.793$ |
    | 2 | $1.113,\ 1.584,\ 0.02989$ | $0.3401,\ 0.5447,\ 0.1151$ | $1.078$ |

    The mean loss is $1.698$, and the perplexity (@def-perplexity) is $e^{1.698}=5.462$.

:::
