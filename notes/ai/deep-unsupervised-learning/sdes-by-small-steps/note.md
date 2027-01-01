---
title: "Noise in Small Steps: SDEs and the Fokker–Planck Equation"
sources: [res-song-2021-score-sde-perturbing-data-with-sdes]
requires: [ai/deep-unsupervised-learning/annealed-langevin-ncsn]
status: draft
---

<!-- Added 2027-01-01: an elementary treatment in our own steps, without stochastic calculus; only the equation's form follows Song et al. 2021, Section 3.1. The scheme is the Euler-Maruyama method; its convergence is stated, not proved. -->

Langevin dynamics and diffusion models move a point a little and shake it a little, many times. What is this process when the steps become very small, and how does the density of the point change?

The idea: in a short time $h$ the drift moves the point by an amount of order $h$, while the noise must have size $\sqrt h$. The smallest case is $dX=-X\,dt+dW$: a pull towards $0$ plus a shake.

::: {#fig-sdes-by-small-steps-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->] (0,0) -- (6.10,0) node[lab,anchor=west] {$t$};
\draw[->] (0,-1.30) -- (0,2.30) node[lab,anchor=south] {$X_t$};
\draw[tick] (1.90,0) -- (1.90,-0.08) node[lab,anchor=north] {$1$};
\draw[tick] (3.80,0) -- (3.80,-0.08) node[lab,anchor=north] {$2$};
\draw[tick] (5.70,0) -- (5.70,-0.08) node[lab,anchor=north] {$3$};
\draw[faint] (0.000,1.800) -- (0.019,1.966) -- (0.038,1.716) -- (0.057,1.736) -- (0.076,1.668) -- (0.095,1.611) -- (0.114,1.575) -- (0.133,1.378) -- (0.152,1.343) -- (0.171,1.252) -- (0.190,1.538) -- (0.209,1.543) -- (0.228,1.496) -- (0.247,1.456) -- (0.266,1.381) -- (0.285,1.272) -- (0.304,1.224) -- (0.323,1.255) -- (0.342,1.221) -- (0.361,1.295) -- (0.380,1.264) -- (0.399,1.254) -- (0.418,1.381) -- (0.437,1.416) -- (0.456,1.356) -- (0.475,1.326) -- (0.494,1.362) -- (0.513,1.522) -- (0.532,1.483) -- (0.551,1.446) -- (0.570,1.522) -- (0.589,1.427) -- (0.608,1.386) -- (0.627,1.452) -- (0.646,1.489) -- (0.665,1.483) -- (0.684,1.528) -- (0.703,1.258) -- (0.722,1.338) -- (0.741,1.238) -- (0.760,1.075) -- (0.779,1.090) -- (0.798,1.142) -- (0.817,1.090) -- (0.836,0.982) -- (0.855,0.975) -- (0.874,0.961) -- (0.893,1.077) -- (0.912,1.134) -- (0.931,1.140) -- (0.950,1.229) -- (0.969,1.198) -- (0.988,1.103) -- (1.007,1.144) -- (1.026,1.185) -- (1.045,1.154) -- (1.064,1.072) -- (1.083,1.082) -- (1.102,0.847) -- (1.121,0.900) -- (1.140,0.935) -- (1.159,0.779) -- (1.178,0.776) -- (1.197,0.682) -- (1.216,0.743) -- (1.235,0.553) -- (1.254,0.465) -- (1.273,0.524) -- (1.292,0.623) -- (1.311,0.422) -- (1.330,0.373) -- (1.349,0.399) -- (1.368,0.340) -- (1.387,0.480) -- (1.406,0.368) -- (1.425,0.396) -- (1.444,0.298) -- (1.463,0.421) -- (1.482,0.415) -- (1.501,0.378) -- (1.520,0.219) -- (1.539,0.368) -- (1.558,0.433) -- (1.577,0.496) -- (1.596,0.593) -- (1.615,0.619) -- (1.634,0.555) -- (1.653,0.478) -- (1.672,0.401) -- (1.691,0.520) -- (1.710,0.384) -- (1.729,0.326) -- (1.748,0.294) -- (1.767,0.311) -- (1.786,0.360) -- (1.805,0.244) -- (1.824,0.086) -- (1.843,0.084) -- (1.862,0.193) -- (1.881,0.259) -- (1.900,0.276) -- (1.919,0.244) -- (1.938,0.268) -- (1.957,0.244) -- (1.976,0.315) -- (1.995,0.240) -- (2.014,0.250) -- (2.033,0.238) -- (2.052,0.284) -- (2.071,0.301) -- (2.090,0.528) -- (2.109,0.657) -- (2.128,0.786) -- (2.147,0.594) -- (2.166,0.558) -- (2.185,0.497) -- (2.204,0.540) -- (2.223,0.330) -- (2.242,0.432) -- (2.261,0.524) -- (2.280,0.401) -- (2.299,0.309) -- (2.318,0.234) -- (2.337,0.236) -- (2.356,0.291) -- (2.375,0.472) -- (2.394,0.450) -- (2.413,0.515) -- (2.432,0.523) -- (2.451,0.677) -- (2.470,0.737) -- (2.489,0.852) -- (2.508,0.747) -- (2.527,0.722) -- (2.546,0.642) -- (2.565,0.771) -- (2.584,0.822) -- (2.603,0.786) -- (2.622,0.738) -- (2.641,0.774) -- (2.660,0.703) -- (2.679,0.612) -- (2.698,0.650) -- (2.717,0.865) -- (2.736,0.834) -- (2.755,0.776) -- (2.774,0.662) -- (2.793,0.536) -- (2.812,0.578) -- (2.831,0.648) -- (2.850,0.643) -- (2.869,0.666) -- (2.888,0.670) -- (2.907,0.676) -- (2.926,0.532) -- (2.945,0.485) -- (2.964,0.490) -- (2.983,0.415) -- (3.002,0.368) -- (3.021,0.290) -- (3.040,0.258) -- (3.059,0.332) -- (3.078,0.292) -- (3.097,0.275) -- (3.116,0.346) -- (3.135,0.400) -- (3.154,0.549) -- (3.173,0.355) -- (3.192,0.429) -- (3.211,0.381) -- (3.230,0.389) -- (3.249,0.461) -- (3.268,0.554) -- (3.287,0.642) -- (3.306,0.649) -- (3.325,0.788) -- (3.344,0.754) -- (3.363,0.734) -- (3.382,0.799) -- (3.401,0.741) -- (3.420,0.928) -- (3.439,1.011) -- (3.458,1.196) -- (3.477,1.182) -- (3.496,1.136) -- (3.515,1.139) -- (3.534,1.194) -- (3.553,1.129) -- (3.572,1.152) -- (3.591,1.139) -- (3.610,1.273) -- (3.629,1.201) -- (3.648,1.283) -- (3.667,1.212) -- (3.686,1.113) -- (3.705,1.038) -- (3.724,0.921) -- (3.743,0.925) -- (3.762,1.008) -- (3.781,1.013) -- (3.800,1.059) -- (3.819,1.195) -- (3.838,1.208) -- (3.857,1.213) -- (3.876,1.176) -- (3.895,1.020) -- (3.914,1.078) -- (3.933,0.909) -- (3.952,0.959) -- (3.971,0.948) -- (3.990,1.040) -- (4.009,1.023) -- (4.028,0.939) -- (4.047,0.962) -- (4.066,0.902) -- (4.085,0.877) -- (4.104,0.872) -- (4.123,0.851) -- (4.142,0.825) -- (4.161,0.742) -- (4.180,0.718) -- (4.199,0.518) -- (4.218,0.499) -- (4.237,0.386) -- (4.256,0.483) -- (4.275,0.592) -- (4.294,0.411) -- (4.313,0.420) -- (4.332,0.404) -- (4.351,0.306) -- (4.370,0.351) -- (4.389,0.306) -- (4.408,0.144) -- (4.427,0.118) -- (4.446,0.104) -- (4.465,0.112) -- (4.484,0.000) -- (4.503,0.056) -- (4.522,0.121) -- (4.541,0.017) -- (4.560,-0.043) -- (4.579,-0.049) -- (4.598,-0.100) -- (4.617,0.058) -- (4.636,0.076) -- (4.655,-0.015) -- (4.674,-0.086) -- (4.693,-0.091) -- (4.712,0.117) -- (4.731,0.100) -- (4.750,0.110) -- (4.769,0.155) -- (4.788,0.150) -- (4.807,0.354) -- (4.826,0.303) -- (4.845,0.367) -- (4.864,0.377) -- (4.883,0.429) -- (4.902,0.319) -- (4.921,0.475) -- (4.940,0.460) -- (4.959,0.458) -- (4.978,0.369) -- (4.997,0.300) -- (5.016,0.348) -- (5.035,0.433) -- (5.054,0.496) -- (5.073,0.600) -- (5.092,0.659) -- (5.111,0.655) -- (5.130,0.723) -- (5.149,0.770) -- (5.168,0.753) -- (5.187,0.811) -- (5.206,0.918) -- (5.225,0.930) -- (5.244,0.889) -- (5.263,0.945) -- (5.282,1.106) -- (5.301,1.076) -- (5.320,1.057) -- (5.339,1.034) -- (5.358,1.134) -- (5.377,0.957) -- (5.396,0.981) -- (5.415,1.078) -- (5.434,0.994) -- (5.453,1.118) -- (5.472,1.155) -- (5.491,1.094) -- (5.510,1.102) -- (5.529,0.953) -- (5.548,0.892) -- (5.567,1.048) -- (5.586,0.957) -- (5.605,1.113) -- (5.624,1.095) -- (5.643,1.173) -- (5.662,1.165) -- (5.681,0.952) -- (5.700,0.891);
\draw[hl] (0.000,1.800) -- (0.190,1.519) -- (0.380,1.230) -- (0.570,1.502) -- (0.760,1.047) -- (0.950,1.202) -- (1.140,0.898) -- (1.330,0.311) -- (1.520,0.164) -- (1.710,0.359) -- (1.900,0.241) -- (2.090,0.496) -- (2.280,0.374) -- (2.470,0.713) -- (2.660,0.684) -- (2.850,0.624) -- (3.040,0.229) -- (3.230,0.374) -- (3.420,0.940) -- (3.610,1.303) -- (3.800,1.069) -- (3.990,1.050) -- (4.180,0.713) -- (4.370,0.322) -- (4.560,-0.090) -- (4.750,0.072) -- (4.940,0.444) -- (5.130,0.711) -- (5.320,1.063) -- (5.510,1.108) -- (5.700,0.891);
\node[lab,anchor=east] at (-0.05,1.80) {$2$};
\end{tikzpicture}
\end{center}
```

$dX=-X\,dt+dW$ from $X_0=2$ up to $t=3$, both paths built from the same noise: step $h=0.1$ (thick) and $h=0.01$ (thin). The smaller step adds detail but keeps the course of the path.

:::

::: {#def-sde-small-steps .definition name="SDE as a limit of small steps"}

Take a *drift* $f(x,t)$, a *noise size* $g(t)$, a step $h>0$, times $t_n=nh$ and independent $Z_n\sim\mathcal N(0,1)$, and iterate

$$
X_{n+1}=X_n+f(X_n,t_n)\,h+g(t_n)\sqrt h\,Z_n .
$$

The *stochastic differential equation* $dX=f(X,t)\,dt+g(t)\,dW$ names the limit of this scheme as $h\to0$. The *Wiener process* $W$ is the limit of the running sums of $\sqrt h\,Z_n$. For $X\in\mathbb R^D$ each $Z_n$ is a standard Gaussian vector.

:::

We take the existence of the limit as given; it holds for the smooth coefficients used here. Running the scheme is the *Euler–Maruyama method*.

::: {#prp-sqrt-h .proposition name="Why the noise scales as the square root of h"}

Let $t=Nh$. The sum of the $N$ terms $h^aZ_n$ has variance $t\,h^{2a-1}$. So it is $\mathcal N(0,t)$ for every $h$ when $a=\frac12$, it vanishes as $h\to0$ when $a>\frac12$, and it blows up when $a<\frac12$.

:::

::: {.proof}

1. Variances of independent terms add (@cor-sum-of-normals): the sum is Gaussian with variance $Nh^{2a}$.
2. Put $N=t/h$.

:::

A single path is random, but the density of $X_t$ evolves by a deterministic equation. To find it, follow the average of a test function instead of the density.

::: {#prp-fokker-planck .proposition name="Fokker–Planck equation"}

In one dimension let $f$ be bounded and smooth, $g$ smooth, and let $p(x,t)$, the density of $X_t$, be smooth. Then

$$
\partial_tp=-\partial_x\bigl(f\,p\bigr)+\frac{g^2}{2}\,\partial_x^2p .
$$

:::

::: {.proof}

We take as given that over a short time $h$ the limit moves from $X=X_t$ as one step of the scheme does, up to errors small compared with $h$: $\Delta=f(X,t)h+g(t)\sqrt h\,Z$.

1. Let $\phi$ have three bounded derivatives and vanish outside an interval.
2. By @thm-taylor-lagrange, $\phi(X+\Delta)=\phi(X)+\phi'(X)\Delta+\tfrac12\phi''(X)\Delta^2+R$ with $|R|\le M|\Delta|^3/6$, $M=\max|\phi'''|$.
3. Given $X$: $\mathbb E\,\Delta=fh$, $\mathbb E\,\Delta^2=g^2h+f^2h^2$ and $\mathbb E|\Delta|^3\le c\,h^{3/2}$ for a constant $c$.
4. Hence $\mathbb E\,\phi(X_{t+h})-\mathbb E\,\phi(X_t)=h\,\mathbb E\bigl[f\phi'+\tfrac12g^2\phi''\bigr]+o(h)$. The $o(h)$ collects the term with $f^2h^2$, the remainder $R$ and the error of replacing the limit by one step.
5. Divide by $h$ and let $h\to0$:

   $$
   \frac{d}{dt}\int\phi\,p\,dx=\int\Bigl(fp\,\phi'+\frac{g^2}{2}\,p\,\phi''\Bigr)dx.
   $$

6. Integrate by parts, once and twice; the boundary terms vanish because $\phi$ does. The right side is $\int\phi\,\bigl(-(fp)'+\tfrac12g^2p''\bigr)dx$.
7. So $\int\phi\,r\,dx=0$ for every such $\phi$, where $r=\partial_tp+(fp)'-\tfrac12g^2p''$. If $r(x_0)>0$, then $r>0$ near $x_0$, and a bump $\phi\ge0$ there gives a positive integral. The same holds for $r<0$. So $r=0$.

:::

In $D$ dimensions the same steps give $\partial_tp=-\nabla\cdot(f\,p)+\tfrac12g^2\,\Delta p$. With $g=0$ there is no noise: $\partial_tp=-\nabla\cdot(f\,p)$ is the *continuity equation* of the flow $dx/dt=f$.

One case can be solved completely, and diffusion models use it.

::: {#prp-linear-sde-moments .proposition name="Mean and variance of a linear SDE"}

Let $\beta(t)>0$ be continuous, $dX=-\tfrac12\beta(t)X\,dt+\sqrt{\beta(t)}\,dW$ and $X_0$ Gaussian. Then $X_t$ is Gaussian, and its mean $m$ and variance $v$ satisfy

$$
m'=-\tfrac12\beta\,m,\qquad v'=\beta\,(1-v).
$$

:::

::: {.proof}

1. Each step of the scheme is a linear map of a Gaussian plus an independent Gaussian, hence Gaussian.
2. $m_{n+1}=(1-\tfrac12\beta h)\,m_n$.
3. $v_{n+1}=(1-\tfrac12\beta h)^2v_n+\beta h=v_n+\beta h(1-v_n)+\tfrac14\beta^2h^2v_n$.
4. Subtract the old value, divide by $h$ and let $h\to0$.

:::

So if $\int_0^t\beta$ grows without bound, the mean decays to $0$ and the variance goes to $1$, whatever the Gaussian start. @exm-sdes-by-small-steps-run shows how fast the scheme approaches these values.
