---
title: "The Gamma Function"
sources: [mit1804-13]
requires: [math/complex-analysis/analytic-continuation-and-transforms/analytic-continuation, math/complex-analysis/real-integrals/branch-cut-integrals]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 13 (sections 13.3 to 13.5), in our own wording; the course derives the properties from the Laplace transform, here the proofs use integration by parts and the Beta integral, and the reflection formula is proved by analytic continuation from the keyhole integral. Values checked numerically. -->

The factorial is defined for integers, but $n!=\int_0^\infty t^ne^{-t}\,dt$ suggests an extension to complex arguments. This integral converges for $\operatorname{Re}z>0$, and analytic continuation turns the result into a meromorphic function on the whole plane. The Gamma function is the standard example of a function defined by an integral and continued by a functional equation.

::: {#def-gamma .definition name="The Gamma function"}
For $\operatorname{Re}z>0$,
$$
\Gamma(z)=\int_0^\infty t^{z-1}e^{-t}\,dt,\qquad t^{z-1}=e^{(z-1)\ln t}.
$$
:::

For $z=x+iy$, $|t^{z-1}e^{-t}|=t^{x-1}e^{-t}$, so the integral converges absolutely when $x>0$ (near $0$ because $x-1>-1$, near $\infty$ because of $e^{-t}$).

::: {#lem-uniform-limit .lemma name="Uniform limits of analytic functions"}
If $f_N$ are analytic on a region $\Omega$ and $f_N\to f$ uniformly on every closed disk in $\Omega$, then $f$ is analytic on $\Omega$.
:::

::: {.proof}
For a closed disk $\overline D\subset\Omega$ with boundary circle $C$ and $z\in D$, Cauchy's integral formula gives $f_N(z)=\frac1{2\pi i}\oint_C\frac{f_N(w)}{w-z}dw$. By uniform convergence on $C$ we can pass to the limit: $f(z)=\frac1{2\pi i}\oint_C\frac{f(w)}{w-z}dw$ ($f$ is continuous as a uniform limit of continuous functions). The right side is analytic in $z\in D$ by the derivative formula, which is proved for such integrals exactly as in @thm-cauchy-derivative-formula.
:::

::: {#prp-gamma-basic .proposition name="Basic properties on the right half-plane"}
1. $\Gamma$ is analytic on $\operatorname{Re}z>0$.
2. $\Gamma(z+1)=z\Gamma(z)$.
3. $\Gamma(n+1)=n!$ for integers $n\ge0$.
4. $\Gamma(\tfrac12)=\sqrt\pi$.
:::

::: {.proof}
1. The truncations $\Gamma_N(z)=\int_{1/N}^Nt^{z-1}e^{-t}dt$ are analytic (the integrand is an entire function of $z$, jointly continuous with its $z$-derivative on a compact $t$-interval, so one may differentiate under the integral). On the strip $a\le\operatorname{Re}z\le b$ with $a>0$ the tails are bounded by $\int_0^{1/N}t^{a-1}dt+\int_N^\infty t^{b-1}e^{-t}dt\to0$, so $\Gamma_N\to\Gamma$ uniformly there, and $\Gamma$ is analytic by the lemma.

2. Integrate by parts, for $\operatorname{Re}z>0$: $\Gamma(z+1)=\int_0^\infty t^ze^{-t}dt=\bigl[-t^ze^{-t}\bigr]_0^\infty+z\int_0^\infty t^{z-1}e^{-t}dt=z\Gamma(z)$; the boundary term vanishes at $0$ because $\operatorname{Re}z>0$ and at $\infty$ because of $e^{-t}$.

3. $\Gamma(1)=\int_0^\infty e^{-t}dt=1$, and by part 2 $\Gamma(n+1)=n\Gamma(n)=\dots=n!\,\Gamma(1)$.

4. With $t=u^2$, $\Gamma(\tfrac12)=\int_0^\infty t^{-1/2}e^{-t}dt=2\int_0^\infty e^{-u^2}du=\sqrt\pi$, by the Gaussian integral.
:::

::: {#thm-gamma-meromorphic .theorem name="Continuation of the Gamma function"}
$\Gamma$ extends to a meromorphic function on $\mathbb C$ whose only singularities are simple poles at $0,-1,-2,\dots$, with
$$
\operatorname{Res}(\Gamma,-n)=\frac{(-1)^n}{n!}.
$$
:::

::: {.proof}
1. The functional equation $\Gamma(z)=\dfrac{\Gamma(z+1)}z$ has a right side that is analytic on $\operatorname{Re}z>-1$ except at $z=0$ (the numerator is analytic there since $\operatorname{Re}(z+1)>0$). It agrees with $\Gamma$ on $\operatorname{Re}z>0$, so it is the analytic continuation of $\Gamma$ to $\{\operatorname{Re}z>-1\}\setminus\{0\}$ (unique by @thm-continuation-unique).

2. Iterating, $\Gamma(z)=\dfrac{\Gamma(z+n+1)}{z(z+1)\cdots(z+n)}$ continues $\Gamma$ to $\{\operatorname{Re}z>-n-1\}\setminus\{0,-1,\dots,-n\}$, for every $n$. Letting $n\to\infty$ gives a meromorphic function on $\mathbb C$ with possible simple poles at $0,-1,-2,\dots$.

3. At $z=-n$ the numerator is $\Gamma(1)=1$ and the denominator has the simple zero $z+n$ times $\prod_{k\ne n}(-n+k)=(-n)(-n+1)\cdots(-1)=(-1)^nn!$ (the factors $k=0,\dots,n-1$). So $\operatorname{Res}(\Gamma,-n)=\dfrac1{(-1)^nn!}=\dfrac{(-1)^n}{n!}$.
:::

::: {#exm-gamma-values .example name="Values"}
$\Gamma(5)=24$; $\Gamma(\tfrac32)=\tfrac12\Gamma(\tfrac12)=\tfrac{\sqrt\pi}2$; and, by the continued functional equation, $\Gamma(-\tfrac12)=\dfrac{\Gamma(1/2)}{-1/2}=-2\sqrt\pi$. Numerical values of the residues at $0,-1,-2,-3$ are $1,-1,\frac12,-\frac16$, as the theorem says.
:::

::: {#thm-reflection-gamma .theorem name="Reflection formula"}
For $z\in\mathbb C\setminus\mathbb Z$,
$$
\Gamma(z)\Gamma(1-z)=\frac\pi{\sin\pi z}.
$$
:::

The proof computes the left side for real $z$ as a keyhole-type integral, and then extends by analytic continuation.

::: {.proof}
1. *Beta integral.* For real $0<z,w$: $\Gamma(z)\Gamma(w)=\int_0^\infty\!\!\int_0^\infty x^{z-1}y^{w-1}e^{-x-y}\,dx\,dy$. Substitute $x=uv$, $y=u(1-v)$ with $u>0$, $0<v<1$ (Jacobian $u$): this equals $\int_0^\infty u^{z+w-1}e^{-u}du\int_0^1v^{z-1}(1-v)^{w-1}dv=\Gamma(z+w)\int_0^1v^{z-1}(1-v)^{w-1}dv$.

2. Take $w=1-z$ with $0<z<1$, and use $\Gamma(1)=1$: $\Gamma(z)\Gamma(1-z)=\int_0^1v^{z-1}(1-v)^{-z}dv$. Substituting $v=\frac t{1+t}$ ($1-v=\frac1{1+t}$, $dv=\frac{dt}{(1+t)^2}$) gives $\int_0^\infty\frac{t^{z-1}}{1+t}\,dt$.

3. By @thm-keyhole this integral is $\dfrac\pi{\sin\pi z}$. So the formula holds for real $z\in(0,1)$.

4. Both sides are analytic on the connected region $\mathbb C\setminus\mathbb Z$ ($\Gamma(z)\Gamma(1-z)$ is analytic where neither factor has a pole, that is for $z\notin\mathbb Z$) and agree on $(0,1)$, which has limit points. By the uniqueness theorem they agree everywhere on $\mathbb C\setminus\mathbb Z$.
:::

::: {#rmk-gamma-function-1 .remark name="Further properties"}
The reflection formula shows again that $\Gamma$ has no zeros ($1/\Gamma$ is entire) and reproduces the values at half-integers: $z=\frac12$ gives $\Gamma(\tfrac12)^2=\pi$. Two other classical facts that we do not prove are Stirling's formula, $\Gamma(z+1)\sim\sqrt{2\pi z}\,(z/e)^z$ as $|z|\to\infty$ in $\operatorname{Re}z>0$, and the duplication formula $2^{2z-1}\Gamma(z)\Gamma(z+\tfrac12)=\sqrt\pi\,\Gamma(2z)$.
:::

::: {#fig-gamma-function-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[xscale=0.9,yscale=0.55]
\draw[->] (-4.4,0) -- (4.0,0); \draw[->] (0,-4.6) -- (0,4.6);
\foreach \n in {-4,-3,-2,-1,1,2,3} {\draw (\n,0) -- (\n,-0.12) node[below, tick] {$\n$};}
\draw[primary, emph] plot[smooth] coordinates {(-3.970,1.455) (-3.956,1.023) (-3.943,0.797) (-3.929,0.659) (-3.916,0.566) (-3.902,0.500) (-3.888,0.450) (-3.875,0.411) (-3.861,0.381) (-3.847,0.356) (-3.834,0.336) (-3.820,0.319) (-3.807,0.305) (-3.793,0.294) (-3.779,0.284) (-3.766,0.276) (-3.752,0.269) (-3.738,0.263) (-3.725,0.258) (-3.711,0.254) (-3.698,0.251) (-3.684,0.249) (-3.670,0.247) (-3.657,0.246) (-3.643,0.245) (-3.629,0.245) (-3.616,0.246) (-3.602,0.247) (-3.589,0.248) (-3.575,0.250) (-3.561,0.253) (-3.548,0.256) (-3.534,0.259) (-3.520,0.263) (-3.507,0.268) (-3.493,0.273) (-3.480,0.278) (-3.466,0.285) (-3.452,0.292) (-3.439,0.299) (-3.425,0.308) (-3.411,0.317) (-3.398,0.328) (-3.384,0.339) (-3.371,0.351) (-3.357,0.365) (-3.343,0.380) (-3.330,0.396) (-3.316,0.414) (-3.302,0.435) (-3.289,0.457) (-3.275,0.482) (-3.262,0.510) (-3.248,0.541) (-3.234,0.577) (-3.221,0.617) (-3.207,0.662) (-3.193,0.715) (-3.180,0.777) (-3.166,0.849) (-3.153,0.934) (-3.139,1.037) (-3.125,1.163) (-3.112,1.321) (-3.098,1.524) (-3.084,1.793) (-3.071,2.168) (-3.057,2.723) (-3.044,3.627)};
\draw[primary, emph] plot[smooth] coordinates {(-2.956,-4.047) (-2.943,-3.144) (-2.929,-2.590) (-2.916,-2.217) (-2.902,-1.950) (-2.888,-1.749) (-2.875,-1.594) (-2.861,-1.470) (-2.847,-1.370) (-2.834,-1.288) (-2.820,-1.220) (-2.807,-1.163) (-2.793,-1.114) (-2.779,-1.073) (-2.766,-1.038) (-2.752,-1.009) (-2.738,-0.983) (-2.725,-0.962) (-2.711,-0.944) (-2.698,-0.929) (-2.684,-0.916) (-2.670,-0.906) (-2.657,-0.899) (-2.643,-0.893) (-2.629,-0.890) (-2.616,-0.888) (-2.602,-0.888) (-2.589,-0.890) (-2.575,-0.894) (-2.561,-0.900) (-2.548,-0.907) (-2.534,-0.916) (-2.520,-0.926) (-2.507,-0.938) (-2.493,-0.953) (-2.480,-0.969) (-2.466,-0.987) (-2.452,-1.007) (-2.439,-1.030) (-2.425,-1.055) (-2.411,-1.083) (-2.398,-1.113) (-2.384,-1.147) (-2.371,-1.184) (-2.357,-1.225) (-2.343,-1.270) (-2.330,-1.319) (-2.316,-1.374) (-2.302,-1.435) (-2.289,-1.503) (-2.275,-1.579) (-2.262,-1.663) (-2.248,-1.758) (-2.234,-1.865) (-2.221,-1.986) (-2.207,-2.125) (-2.193,-2.284) (-2.180,-2.470) (-2.166,-2.687) (-2.153,-2.945) (-2.139,-3.255) (-2.125,-3.635) (-2.112,-4.110)};
\draw[primary, emph] plot[smooth] coordinates {(-1.847,3.902) (-1.834,3.651) (-1.820,3.441) (-1.807,3.263) (-1.793,3.112) (-1.779,2.983) (-1.766,2.872) (-1.752,2.776) (-1.738,2.692) (-1.725,2.620) (-1.711,2.558) (-1.698,2.505) (-1.684,2.459) (-1.670,2.420) (-1.657,2.388) (-1.643,2.361) (-1.629,2.340) (-1.616,2.324) (-1.602,2.312) (-1.589,2.305) (-1.575,2.302) (-1.561,2.304) (-1.548,2.310) (-1.534,2.320) (-1.520,2.334) (-1.507,2.352) (-1.493,2.375) (-1.480,2.402) (-1.466,2.434) (-1.452,2.470) (-1.439,2.512) (-1.425,2.558) (-1.411,2.611) (-1.398,2.669) (-1.384,2.734) (-1.371,2.806) (-1.357,2.887) (-1.343,2.975) (-1.330,3.074) (-1.316,3.183) (-1.302,3.305) (-1.289,3.440) (-1.275,3.591) (-1.262,3.761) (-1.248,3.951) (-1.234,4.166)};
\draw[primary, emph] plot[smooth] coordinates {(-0.684,-4.141) (-0.670,-4.043) (-0.657,-3.956) (-0.643,-3.879) (-0.629,-3.812) (-0.616,-3.754) (-0.602,-3.704) (-0.589,-3.662) (-0.575,-3.626) (-0.561,-3.597) (-0.548,-3.575) (-0.534,-3.559) (-0.520,-3.549) (-0.507,-3.545) (-0.493,-3.547) (-0.480,-3.554) (-0.466,-3.568) (-0.452,-3.587) (-0.439,-3.613) (-0.425,-3.646) (-0.411,-3.685) (-0.398,-3.731) (-0.384,-3.785) (-0.371,-3.846) (-0.357,-3.917) (-0.343,-3.997) (-0.330,-4.088) (-0.316,-4.190)};
\draw[primary, emph] plot[smooth] coordinates {(0.237,3.837) (0.289,3.115) (0.340,2.621) (0.392,2.264) (0.444,1.995) (0.496,1.788) (0.547,1.623) (0.599,1.491) (0.651,1.383) (0.703,1.294) (0.754,1.220) (0.806,1.157) (0.858,1.105) (0.910,1.061) (0.961,1.024) (1.013,0.993) (1.065,0.967) (1.117,0.945) (1.168,0.927) (1.220,0.913) (1.272,0.902) (1.323,0.894) (1.375,0.889) (1.427,0.886) (1.479,0.886) (1.530,0.888) (1.582,0.892) (1.634,0.898) (1.686,0.906) (1.737,0.916) (1.789,0.929) (1.841,0.943) (1.893,0.959) (1.944,0.978) (1.996,0.998) (2.048,1.021) (2.100,1.046) (2.151,1.074) (2.203,1.104) (2.255,1.136) (2.307,1.171) (2.358,1.209) (2.410,1.250) (2.462,1.295) (2.513,1.342) (2.565,1.393) (2.617,1.448) (2.669,1.507) (2.720,1.570) (2.772,1.638) (2.824,1.711) (2.876,1.789) (2.927,1.872) (2.979,1.962) (3.031,2.058) (3.083,2.161) (3.134,2.272) (3.186,2.391) (3.238,2.518) (3.290,2.655) (3.341,2.801) (3.393,2.959) (3.445,3.129) (3.497,3.311) (3.548,3.506) (3.600,3.717)};
\end{tikzpicture}
\end{center}
```

The Gamma function on the real axis: simple poles at $0,-1,-2,\dots$ and $\Gamma(n+1)=n!$ at the positive integers.

:::
