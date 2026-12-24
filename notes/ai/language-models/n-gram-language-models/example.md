<!-- Added 2026-12-25 (learning path, AI stage 5): a run with numbers of our own, computed by a script. -->

::: {#exm-n-gram-add-one .example name="Add-one smoothing and perplexity" level="easy"}

*Problem:* On the three training sentences of @exm-n-gram-1, smooth the bigram model with $\delta=1$ and find the perplexity of "the cat sat on the rug" and of "the dog ate the fish".

*Solution:*

1. $V$ has $11$ tokens: the, cat, sat, on, mat, ate, fish, dog, rug, $\langle/s\rangle$ and $\langle\text{UNK}\rangle$. No training word is replaced here, so $\langle\text{UNK}\rangle$ has count $0$. Each probability is $(\operatorname{count}(h,w)+1)/(\operatorname{count}(h)+11)$.
2. The first sentence, with $\ln$ the natural logarithm:

| $h\to w$ | counts | without smoothing | add-one | $-\ln P$ |
|---|---|---|---|---|
| $\langle s\rangle\to$ the | $3,3$ | $1$ | $4/14$ | $1.253$ |
| the $\to$ cat | $2,6$ | $1/3$ | $3/17$ | $1.735$ |
| cat $\to$ sat | $1,2$ | $1/2$ | $2/13$ | $1.872$ |
| sat $\to$ on | $2,2$ | $1$ | $3/13$ | $1.466$ |
| on $\to$ the | $2,2$ | $1$ | $3/13$ | $1.466$ |
| the $\to$ rug | $1,6$ | $1/6$ | $2/17$ | $2.140$ |
| rug $\to\langle/s\rangle$ | $1,1$ | $1$ | $2/12$ | $1.792$ |

The column "counts" is $\operatorname{count}(h,w),\operatorname{count}(h)$. The sum of the last column is $11.72$, so $H=11.72/7=1.675$ and the perplexity is $e^{H}\approx5.338$, against $1.669$ without smoothing.

3. The second sentence:

| $h\to w$ | counts | without smoothing | add-one | $-\ln P$ |
|---|---|---|---|---|
| $\langle s\rangle\to$ the | $3,3$ | $1$ | $4/14$ | $1.253$ |
| the $\to$ dog | $1,6$ | $1/6$ | $2/17$ | $2.140$ |
| dog $\to$ ate | $0,1$ | $0$ | $1/12$ | $2.485$ |
| ate $\to$ the | $1,1$ | $1$ | $2/12$ | $1.792$ |
| the $\to$ fish | $1,6$ | $1/6$ | $2/17$ | $2.140$ |
| fish $\to\langle/s\rangle$ | $1,1$ | $1$ | $2/12$ | $1.792$ |

The sum is $11.60$, so $H=11.60/6=1.934$ and the perplexity is $\approx6.914$. Without smoothing it is infinite.

4. Interpolation instead, with $\lambda_2=0.7$ for the bigram and $\lambda_1=0.3$ for the unigram: the training text has $N=20$ predicted tokens, one of them "ate", so $P(\text{ate}\mid\text{dog})=0.7\cdot0+0.3\cdot\frac1{20}=0.015$.

:::
