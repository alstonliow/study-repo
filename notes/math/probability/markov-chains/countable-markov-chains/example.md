<!-- Own examples (source key eecs126-3, in note.md). -->

::: {#exm-random-walk-on-integers .example name="Random walk on the integers"}
On $\mathbb{Z}$ step $+1$ with probability $p$ and $-1$ with probability $1-p$. A return to $0$ at time $2n$ needs $n$ steps each way, so
$$P^{2n}(0,0)=\binom{2n}{n}p^n(1-p)^n\approx\frac{(4p(1-p))^n}{\sqrt{\pi n}}.$$
If $p\ne\tfrac12$ then $4p(1-p)<1$, the series converges, and the walk is transient. If $p=\tfrac12$ the terms are about $1/\sqrt{\pi n}$, the series diverges, and the walk is recurrent; it is null recurrent, since a uniform "distribution" on $\mathbb{Z}$ is the only candidate invariant measure and it cannot be normalised.
:::

::: {#exm-birth-death-chain .example name="Reflected random walk"}
On $\{0,1,2,\dots\}$ move up with probability $p$ and down with probability $q=1-p$ (staying at $0$ instead of going down). The balance equations $\pi(i)p=\pi(i+1)q$ give $\pi(i)=\pi(0)(p/q)^i$. If $p<q$ this sums to a distribution, $\pi(i)=(1-\rho)\rho^i$ with $\rho=p/q$, and the chain is positive recurrent; if $p\ge q$ there is no invariant distribution.
:::
