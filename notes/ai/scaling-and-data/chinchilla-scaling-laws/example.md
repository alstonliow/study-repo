<!-- 2026-12-29: synthetic losses from the parametric form of the note with its illustrative constants; computed by a script. -->

::: {#exm-chinchilla-scaling-laws-isoflops-run .example name="Fitting three IsoFLOPs profiles" level="medium"}

*Problem:* The losses are $1.69+400N^{-0.34}+410D^{-0.28}$ with $D=C/(6N)$, rounded to $4$ decimals. Fit $N_{\text{opt}}=cC^a$ from three runs per budget and extrapolate to $C=10^{20}$.

*Solution:*

1. The sizes double, so $h=\ln2$. The vertex is found from the three losses; the best run is the middle one in every group.

| $C$ | sizes $N/10^6$ | losses | vertex $N/10^6$ |
|--|---|-------|----|
| $10^{16}$ | 4, 8, 16 | 5.5491, 5.4099, 5.4437 | 9.881 |
| $10^{17}$ | 10, 20, 40 | 4.4306, 4.3104, 4.3129 | 27.89 |
| $10^{18}$ | 30, 60, 120 | 3.6038, 3.5269, 3.5357 | 79.02 |

2. The points for the regression, with $\bar x=39.14$:

| $x=\ln C$ | $z$, vertex | $z$, best run |
|---|---|---|
| 36.84 | 16.106 | 15.895 |
| 39.14 | 17.144 | 16.811 |
| 41.45 | 18.185 | 17.910 |

3. With the vertices, $a=0.4515$ and $c=0.5899$. At $C=10^{20}$ this gives $N_{\text{opt}}=6.32\times10^8$ and $D_{\text{opt}}=2.64\times10^{10}$.

4. With the best runs, $a=0.4375$ and $c=0.7752$, giving $N_{\text{opt}}=4.37\times10^8$ and $D_{\text{opt}}=3.82\times10^{10}$.

5. The minimum of the loss itself at $10^{20}$ is $6.30\times10^8$ (@thm-optimal-allocation). The vertex fit is close; the best-run fit is $31\%$ low, because the sizes tried are a factor of $2$ apart.

:::
