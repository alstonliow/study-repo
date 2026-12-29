<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-em-gmm-run .example name="EM until nothing changes"}

*Problem:* continue the run of @exm-em-gmm-step on the points $0,1,4,5$ and watch the log-likelihood.

*Solution:* each row shows the parameters and the log-likelihood they give.

| iterations | $\phi$ | $\mu$ | $\sigma^2$ | log-likelihood |
|---|---|---|---|---|
| $0$ | $0.500,\ 0.500$ | $0,\ 1$ | $1,\ 1$ | $-17.959$ |
| $1$ | $0.260,\ 0.740$ | $0.528,\ 3.193$ | $0.799,\ 3.617$ | $-7.976$ |
| $2$ | $0.320,\ 0.680$ | $0.438,\ 3.469$ | $0.250,\ 3.192$ | $-7.445$ |
| $3$ | $0.395,\ 0.605$ | $0.442,\ 3.846$ | $0.247,\ 2.286$ | $-7.111$ |
| $4$ | $0.458,\ 0.542$ | $0.470,\ 4.217$ | $0.249,\ 1.199$ | $-6.523$ |
| $5$ | $0.497,\ 0.503$ | $0.497,\ 4.477$ | $0.250,\ 0.329$ | $-5.712$ |
| $6$ | $0.500,\ 0.500$ | $0.500,\ 4.500$ | $0.250,\ 0.250$ | $-5.676$ |

The start was poor, with both means at the left group, and still the second component moves over to $\{4,5\}$. The log-likelihood grows in every row, but not evenly: it is slow in the middle and quick again when the groups separate. So stop only when the change is really small.

:::
