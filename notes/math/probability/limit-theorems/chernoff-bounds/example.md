<!-- Own example, kept with the Chernoff bound (mcs-19.6). -->

::: {#exm-chernoff-coin .example name="Many heads" level="medium"}
Toss a fair coin $1000$ times, with $T$ the number of heads, $E[T]=500$. With $c=1.2$, $\beta(1.2)\approx0.0188$, so
$$\Pr(T\ge600)\le e^{-0.0188\cdot500}\approx8\times10^{-5}.$$
Chebyshev's inequality gives only $\Pr(|T-500|\ge100)\le\frac{250}{100^2}=0.025$ (@exm-markov-vs-chebyshev compares the weaker bounds). The true value is about $1.4\times10^{-10}$.
:::
