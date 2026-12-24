---
title: "Positive Definite Matrices and Minima"
sources: [mit1806-25, mit1806-27]
requires: [math/linear-algebra/eigenvalues/symmetric-matrices]
status: draft
---

<!-- Added 2026-11-18 from MIT 18.06SC (Fall 2011), Lecture 25 (second half) and Lecture 27, in our own wording; proofs written out in steps. Example numbers checked with sympy. -->

For which symmetric matrices $S$ is the number $\mathbf x^{\mathsf T}S\mathbf x$ positive for every $\mathbf x\ne\mathbf0$? For these a critical point with second derivatives $S$ is a minimum, and Cholesky factorization works on them (@sec-math-numerical-direct-solvers-cholesky-factorization).

::: {#def-positive-definite .definition name="Positive definite matrix"}

A real symmetric matrix $S$ is *positive definite* if
$$\mathbf{x}^{\mathsf T}S\mathbf{x}>0\qquad\text{for every }\mathbf{x}\neq\mathbf{0}.$$
It is *positive semidefinite* if $\mathbf{x}^{\mathsf T}S\mathbf{x}\ge0$ for every $\mathbf{x}$.

:::

The number $\mathbf{x}^{\mathsf T}S\mathbf{x}=\sum_{i,j}s_{ij}x_ix_j$ is a *quadratic form*. For $S=\begin{bmatrix}a&b\\b&c\end{bmatrix}$ it is $ax^2+2bxy+cy^2$.

::: {#thm-positive-definite-tests .theorem name="Tests for positive definiteness"}

For a real symmetric $n\times n$ matrix $S$ the following are equivalent:

1. $\mathbf{x}^{\mathsf T}S\mathbf{x}>0$ for all $\mathbf{x}\neq\mathbf{0}$;
2. all eigenvalues of $S$ are positive;
3. all $n$ pivots of $S$ are positive (elimination without row exchanges);
4. all upper-left determinants $\det S_1,\dots,\det S_n$ are positive, where $S_k$ is the upper-left $k\times k$ submatrix;
5. $S=A^{\mathsf T}A$ for some matrix $A$ with independent columns.

:::

::: {.proof}

1. **(1)⇔(2).** By the spectral theorem (@cor-real-symmetric-orthogonally-diagonalisable), with $\mathbf{y}=Q^{\mathsf T}\mathbf{x}$, $\mathbf{x}^{\mathsf T}S\mathbf{x}=\mathbf{y}^{\mathsf T}\Lambda\mathbf{y}=\sum\lambda_iy_i^2$. As $\mathbf{x}$ runs over nonzero vectors, so does $\mathbf{y}$. The sum is always positive iff every $\lambda_i>0$ (take $\mathbf{y}=\mathbf{e}_i$ for the converse).

2. **(1)⇒(4).** Each $S_k$ is positive definite (use vectors $\mathbf{x}$ whose last $n-k$ entries are $0$), so by (2) its eigenvalues are positive and $\det S_k$, their product (@thm-trace-determinant-eigenvalues), is positive.

3. **(4)⇒(3).** Elimination on $S$ restricted to the first $k$ rows and columns is elimination on $S_k$, so $\det S_k=d_1\cdots d_k$ (@cor-determinant-pivots) as long as the pivots are nonzero. Hence $d_k=\det S_k/\det S_{k-1}>0$ for every $k$, which also shows that no zero pivot appears.

4. **(3)⇒(1).** $S=LDL^{\mathsf T}$ (@prp-symmetric-ldlt), so $\mathbf{x}^{\mathsf T}S\mathbf{x}=\mathbf{z}^{\mathsf T}D\mathbf{z}=\sum d_iz_i^2$ with $\mathbf{z}=L^{\mathsf T}\mathbf{x}\neq\mathbf{0}$ ($L^{\mathsf T}$ is invertible). This is positive.

5. **(5)⇒(1).** $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x}=\lVert A\mathbf{x}\rVert^2>0$, because $A\mathbf{x}\ne\mathbf{0}$ for $\mathbf{x}\neq\mathbf{0}$ when the columns are independent.

6. **(3)⇒(5).** Take $A=\sqrt D\,L^{\mathsf T}$, which is invertible: $A^{\mathsf T}A=L\sqrt D\sqrt DL^{\mathsf T}=S$.

:::

The same argument as in step 1, with $\ge$, shows that a symmetric $S$ is positive semidefinite exactly when all its eigenvalues are $\ge0$. The pivot and determinant tests do not carry over: for $S=\begin{bmatrix}0&0\\0&-1\end{bmatrix}$ both upper-left determinants are $0$, yet $\mathbf x^{\mathsf T}S\mathbf x=-x_2^2$.

::: {#fig-positive-definite-matrices-4}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[hl box] (S) at (0,0) {$S$ positive definite};
\node[box] (t0) at (0.00,1.90) {$\mathbf x^{\mathsf T}S\mathbf x>0$ for $\mathbf x\ne\mathbf 0$};
\draw[<->, emph] (S) -- (t0);
\node[box] (t1) at (4.09,0.59) {all eigenvalues $>0$};
\draw[<->, emph] (S) -- (t1);
\node[box] (t2) at (2.53,-1.54) {all pivots $>0$};
\draw[<->, emph] (S) -- (t2);
\node[box] (t3) at (-2.53,-1.54) {all upper-left $\det S_k>0$};
\draw[<->, emph] (S) -- (t3);
\node[box] (t4) at (-4.09,0.59) {$S=A^{\mathsf T}A$, independent columns};
\draw[<->, emph] (S) -- (t4);
\end{tikzpicture}
\end{center}
```

The five equivalent tests of @thm-positive-definite-tests. Any one of them can be checked; for a numerical matrix the pivots are cheapest, for a proof the energy $\mathbf x^{\mathsf T}S\mathbf x$ is often easiest.

:::

::: {#exm-positive-definite-threshold .example name="Where definiteness stops"}

$S=\begin{bmatrix}2&4\\4&c\end{bmatrix}$ has $\det S_1=2$ and $\det S_2=2c-16$. It is positive definite exactly when $c>8$. At $c=8$ it is semidefinite: $\mathbf{x}^{\mathsf T}S\mathbf{x}=2x^2+8xy+8y^2=2(x+2y)^2$, which vanishes along $x=-2y$. For $c<8$ the form takes negative values, e.g. at $(2,-1)$ it equals $8-16+c=c-8$.

:::

::: {#fig-positive-definite-matrices-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0.0,0)}]
\draw[->, muted] (-2.0,0) -- (2.1,0);
\draw[->, muted] (0,-2.0) -- (0,2.1);
\draw[emph, primary] (0.707,0.000) -- (0.683,0.012) -- (0.661,0.023) -- (0.639,0.034) -- (0.619,0.043) -- (0.600,0.053) -- (0.582,0.061) -- (0.565,0.069) -- (0.549,0.077) -- (0.533,0.084) -- (0.518,0.091) -- (0.504,0.098) -- (0.491,0.104) -- (0.478,0.110) -- (0.465,0.116) -- (0.454,0.122) -- (0.442,0.127) -- (0.431,0.132) -- (0.421,0.137) -- (0.410,0.141) -- (0.400,0.146) -- (0.391,0.150) -- (0.382,0.154) -- (0.373,0.158) -- (0.364,0.162) -- (0.356,0.166) -- (0.348,0.169) -- (0.340,0.173) -- (0.332,0.176) -- (0.324,0.180) -- (0.317,0.183) -- (0.310,0.186) -- (0.303,0.189) -- (0.296,0.192) -- (0.289,0.195) -- (0.283,0.198) -- (0.276,0.201) -- (0.270,0.204) -- (0.264,0.206) -- (0.258,0.209) -- (0.252,0.211) -- (0.246,0.214) -- (0.240,0.216) -- (0.235,0.219) -- (0.229,0.221) -- (0.224,0.224) -- (0.218,0.226) -- (0.213,0.228) -- (0.208,0.230) -- (0.202,0.233) -- (0.197,0.235) -- (0.192,0.237) -- (0.187,0.239) -- (0.182,0.241) -- (0.177,0.243) -- (0.172,0.246) -- (0.167,0.248) -- (0.162,0.250) -- (0.157,0.252) -- (0.152,0.254) -- (0.148,0.256) -- (0.143,0.258) -- (0.138,0.260) -- (0.133,0.262) -- (0.129,0.264) -- (0.124,0.266) -- (0.119,0.268) -- (0.114,0.270) -- (0.110,0.272) -- (0.105,0.274) -- (0.100,0.275) -- (0.096,0.277) -- (0.091,0.279) -- (0.086,0.281) -- (0.081,0.283) -- (0.076,0.285) -- (0.072,0.287) -- (0.067,0.289) -- (0.062,0.291) -- (0.057,0.293) -- (0.052,0.295) -- (0.047,0.297) -- (0.042,0.299) -- (0.037,0.301) -- (0.032,0.303) -- (0.027,0.305) -- (0.022,0.308) -- (0.016,0.310) -- (0.011,0.312) -- (0.005,0.314) -- (0.000,0.316) -- (-0.006,0.318) -- (-0.011,0.321) -- (-0.017,0.323) -- (-0.023,0.325) -- (-0.029,0.328) -- (-0.035,0.330) -- (-0.041,0.332) -- (-0.047,0.335) -- (-0.053,0.337) -- (-0.060,0.340) -- (-0.067,0.343) -- (-0.073,0.345) -- (-0.080,0.348) -- (-0.087,0.351) -- (-0.095,0.354) -- (-0.102,0.356) -- (-0.110,0.359) -- (-0.118,0.362) -- (-0.126,0.366) -- (-0.134,0.369) -- (-0.143,0.372) -- (-0.152,0.375) -- (-0.161,0.379) -- (-0.170,0.383) -- (-0.180,0.386) -- (-0.190,0.390) -- (-0.201,0.394) -- (-0.212,0.398) -- (-0.223,0.402) -- (-0.235,0.407) -- (-0.247,0.411) -- (-0.260,0.416) -- (-0.273,0.421) -- (-0.287,0.426) -- (-0.302,0.431) -- (-0.317,0.437) -- (-0.333,0.442) -- (-0.350,0.449) -- (-0.368,0.455) -- (-0.387,0.461) -- (-0.407,0.468) -- (-0.428,0.476) -- (-0.451,0.483) -- (-0.475,0.491) -- (-0.500,0.500) -- (-0.527,0.509) -- (-0.556,0.518) -- (-0.587,0.528) -- (-0.620,0.539) -- (-0.655,0.550) -- (-0.694,0.562) -- (-0.734,0.574) -- (-0.778,0.587) -- (-0.826,0.600) -- (-0.877,0.614) -- (-0.931,0.628) -- (-0.989,0.642) -- (-1.051,0.657) -- (-1.116,0.670) -- (-1.183,0.683) -- (-1.252,0.694) -- (-1.321,0.702) -- (-1.387,0.707) -- (-1.448,0.706) -- (-1.501,0.700) -- (-1.542,0.687) -- (-1.569,0.666) -- (-1.581,0.639) -- (-1.576,0.605) -- (-1.556,0.566) -- (-1.523,0.524) -- (-1.480,0.481) -- (-1.430,0.437) -- (-1.376,0.395) -- (-1.319,0.354) -- (-1.263,0.315) -- (-1.207,0.279) -- (-1.154,0.245) -- (-1.102,0.214) -- (-1.054,0.186) -- (-1.008,0.160) -- (-0.965,0.136) -- (-0.925,0.114) -- (-0.887,0.093) -- (-0.852,0.075) -- (-0.819,0.057) -- (-0.789,0.041) -- (-0.760,0.027) -- (-0.733,0.013) -- (-0.707,0.000) -- (-0.683,-0.012) -- (-0.661,-0.023) -- (-0.639,-0.034) -- (-0.619,-0.043) -- (-0.600,-0.053) -- (-0.582,-0.061) -- (-0.565,-0.069) -- (-0.549,-0.077) -- (-0.533,-0.084) -- (-0.518,-0.091) -- (-0.504,-0.098) -- (-0.491,-0.104) -- (-0.478,-0.110) -- (-0.465,-0.116) -- (-0.454,-0.122) -- (-0.442,-0.127) -- (-0.431,-0.132) -- (-0.421,-0.137) -- (-0.410,-0.141) -- (-0.400,-0.146) -- (-0.391,-0.150) -- (-0.382,-0.154) -- (-0.373,-0.158) -- (-0.364,-0.162) -- (-0.356,-0.166) -- (-0.348,-0.169) -- (-0.340,-0.173) -- (-0.332,-0.176) -- (-0.324,-0.180) -- (-0.317,-0.183) -- (-0.310,-0.186) -- (-0.303,-0.189) -- (-0.296,-0.192) -- (-0.289,-0.195) -- (-0.283,-0.198) -- (-0.276,-0.201) -- (-0.270,-0.204) -- (-0.264,-0.206) -- (-0.258,-0.209) -- (-0.252,-0.211) -- (-0.246,-0.214) -- (-0.240,-0.216) -- (-0.235,-0.219) -- (-0.229,-0.221) -- (-0.224,-0.224) -- (-0.218,-0.226) -- (-0.213,-0.228) -- (-0.208,-0.230) -- (-0.202,-0.233) -- (-0.197,-0.235) -- (-0.192,-0.237) -- (-0.187,-0.239) -- (-0.182,-0.241) -- (-0.177,-0.243) -- (-0.172,-0.246) -- (-0.167,-0.248) -- (-0.162,-0.250) -- (-0.157,-0.252) -- (-0.152,-0.254) -- (-0.148,-0.256) -- (-0.143,-0.258) -- (-0.138,-0.260) -- (-0.133,-0.262) -- (-0.129,-0.264) -- (-0.124,-0.266) -- (-0.119,-0.268) -- (-0.114,-0.270) -- (-0.110,-0.272) -- (-0.105,-0.274) -- (-0.100,-0.275) -- (-0.096,-0.277) -- (-0.091,-0.279) -- (-0.086,-0.281) -- (-0.081,-0.283) -- (-0.076,-0.285) -- (-0.072,-0.287) -- (-0.067,-0.289) -- (-0.062,-0.291) -- (-0.057,-0.293) -- (-0.052,-0.295) -- (-0.047,-0.297) -- (-0.042,-0.299) -- (-0.037,-0.301) -- (-0.032,-0.303) -- (-0.027,-0.305) -- (-0.022,-0.308) -- (-0.016,-0.310) -- (-0.011,-0.312) -- (-0.005,-0.314) -- (-0.000,-0.316) -- (0.006,-0.318) -- (0.011,-0.321) -- (0.017,-0.323) -- (0.023,-0.325) -- (0.029,-0.328) -- (0.035,-0.330) -- (0.041,-0.332) -- (0.047,-0.335) -- (0.053,-0.337) -- (0.060,-0.340) -- (0.067,-0.343) -- (0.073,-0.345) -- (0.080,-0.348) -- (0.087,-0.351) -- (0.095,-0.354) -- (0.102,-0.356) -- (0.110,-0.359) -- (0.118,-0.362) -- (0.126,-0.366) -- (0.134,-0.369) -- (0.143,-0.372) -- (0.152,-0.375) -- (0.161,-0.379) -- (0.170,-0.383) -- (0.180,-0.386) -- (0.190,-0.390) -- (0.201,-0.394) -- (0.212,-0.398) -- (0.223,-0.402) -- (0.235,-0.407) -- (0.247,-0.411) -- (0.260,-0.416) -- (0.273,-0.421) -- (0.287,-0.426) -- (0.302,-0.431) -- (0.317,-0.437) -- (0.333,-0.442) -- (0.350,-0.449) -- (0.368,-0.455) -- (0.387,-0.461) -- (0.407,-0.468) -- (0.428,-0.476) -- (0.451,-0.483) -- (0.475,-0.491) -- (0.500,-0.500) -- (0.527,-0.509) -- (0.556,-0.518) -- (0.587,-0.528) -- (0.620,-0.539) -- (0.655,-0.550) -- (0.694,-0.562) -- (0.734,-0.574) -- (0.778,-0.587) -- (0.826,-0.600) -- (0.877,-0.614) -- (0.931,-0.628) -- (0.989,-0.642) -- (1.051,-0.657) -- (1.116,-0.670) -- (1.183,-0.683) -- (1.252,-0.694) -- (1.321,-0.702) -- (1.387,-0.707) -- (1.448,-0.706) -- (1.501,-0.700) -- (1.542,-0.687) -- (1.569,-0.666) -- (1.581,-0.639) -- (1.576,-0.605) -- (1.556,-0.566) -- (1.523,-0.524) -- (1.480,-0.481) -- (1.430,-0.437) -- (1.376,-0.395) -- (1.319,-0.354) -- (1.263,-0.315) -- (1.207,-0.279) -- (1.154,-0.245) -- (1.102,-0.214) -- (1.054,-0.186) -- (1.008,-0.160) -- (0.965,-0.136) -- (0.925,-0.114) -- (0.887,-0.093) -- (0.852,-0.075) -- (0.819,-0.057) -- (0.789,-0.041) -- (0.760,-0.027) -- (0.733,-0.013) -- (0.707,-0.000);
\node[lab, note] at (0,-2.3) {$c=10$: ellipse};
\end{scope}
\begin{scope}[shift={(4.6,0)}]
\draw[->, muted] (-2.0,0) -- (2.1,0);
\draw[->, muted] (0,-2.0) -- (0,2.1);
\draw[emph, primary] (-1.9,1.304) -- (1.9,-0.596); \draw[emph, primary] (-1.9,0.596) -- (1.9,-1.304);
\node[lab, note] at (0,-2.3) {$c=8$: two lines};
\end{scope}
\begin{scope}[shift={(9.2,0)}]
\draw[->, muted] (-2.0,0) -- (2.1,0);
\draw[->, muted] (0,-2.0) -- (0,2.1);
\draw[emph, primary] (0.707,0.000) -- (0.683,0.012) -- (0.661,0.023) -- (0.641,0.034) -- (0.622,0.043) -- (0.603,0.053) -- (0.587,0.062) -- (0.570,0.070) -- (0.555,0.078) -- (0.541,0.086) -- (0.527,0.093) -- (0.514,0.100) -- (0.502,0.107) -- (0.490,0.113) -- (0.478,0.119) -- (0.468,0.125) -- (0.457,0.131) -- (0.447,0.137) -- (0.437,0.142) -- (0.428,0.147) -- (0.419,0.152) -- (0.410,0.157) -- (0.401,0.162) -- (0.393,0.167) -- (0.385,0.171) -- (0.377,0.176) -- (0.369,0.180) -- (0.362,0.184) -- (0.355,0.189) -- (0.348,0.193) -- (0.341,0.197) -- (0.334,0.201) -- (0.327,0.204) -- (0.321,0.208) -- (0.314,0.212) -- (0.308,0.216) -- (0.302,0.219) -- (0.296,0.223) -- (0.290,0.226) -- (0.284,0.230) -- (0.278,0.233) -- (0.272,0.237) -- (0.267,0.240) -- (0.261,0.243) -- (0.255,0.247) -- (0.250,0.250) -- (0.245,0.253) -- (0.239,0.257) -- (0.234,0.260) -- (0.229,0.263) -- (0.223,0.266) -- (0.218,0.269) -- (0.213,0.272) -- (0.208,0.276) -- (0.203,0.279) -- (0.197,0.282) -- (0.192,0.285) -- (0.187,0.288) -- (0.182,0.291) -- (0.177,0.295) -- (0.172,0.298) -- (0.167,0.301) -- (0.162,0.304) -- (0.157,0.307) -- (0.151,0.310) -- (0.146,0.314) -- (0.141,0.317) -- (0.136,0.320) -- (0.131,0.323) -- (0.125,0.327) -- (0.120,0.330) -- (0.115,0.333) -- (0.109,0.337) -- (0.104,0.340) -- (0.099,0.344) -- (0.093,0.347) -- (0.088,0.351) -- (0.082,0.355) -- (0.076,0.358) -- (0.070,0.362) -- (0.065,0.366) -- (0.059,0.370) -- (0.053,0.374) -- (0.046,0.378) -- (0.040,0.382) -- (0.034,0.386) -- (0.027,0.390) -- (0.021,0.395) -- (0.014,0.399) -- (0.007,0.404) -- (0.000,0.408) -- (-0.007,0.413) -- (-0.015,0.418) -- (-0.022,0.423) -- (-0.030,0.428) -- (-0.038,0.434) -- (-0.046,0.439) -- (-0.055,0.445) -- (-0.063,0.451) -- (-0.072,0.457) -- (-0.082,0.464) -- (-0.091,0.470) -- (-0.101,0.477) -- (-0.112,0.485) -- (-0.123,0.492) -- (-0.134,0.500) -- (-0.146,0.508) -- (-0.158,0.517) -- (-0.171,0.526) -- (-0.185,0.536) -- (-0.199,0.546) -- (-0.214,0.557) -- (-0.230,0.568) -- (-0.247,0.581) -- (-0.264,0.594) -- (-0.284,0.608) -- (-0.304,0.623) -- (-0.326,0.640) -- (-0.350,0.658) -- (-0.375,0.677) -- (-0.403,0.699) -- (-0.434,0.723) -- (-0.468,0.749) -- (-0.506,0.779) -- (-0.548,0.813) -- (-0.596,0.852) -- (-0.652,0.897) -- (-0.716,0.950) -- (-0.793,1.015) -- (-0.887,1.096) -- (-1.006,1.199) -- (-1.165,1.340);
\draw[emph, primary] (-1.866,0.500) -- (-1.626,0.405) -- (-1.454,0.336) -- (-1.324,0.281) -- (-1.220,0.237) -- (-1.135,0.200) -- (-1.064,0.169) -- (-1.003,0.141) -- (-0.950,0.117) -- (-0.903,0.095) -- (-0.862,0.075) -- (-0.825,0.058) -- (-0.791,0.041) -- (-0.761,0.027) -- (-0.733,0.013) -- (-0.707,0.000) -- (-0.683,-0.012) -- (-0.661,-0.023) -- (-0.641,-0.034) -- (-0.622,-0.043) -- (-0.603,-0.053) -- (-0.587,-0.062) -- (-0.570,-0.070) -- (-0.555,-0.078) -- (-0.541,-0.086) -- (-0.527,-0.093) -- (-0.514,-0.100) -- (-0.502,-0.107) -- (-0.490,-0.113) -- (-0.478,-0.119) -- (-0.468,-0.125) -- (-0.457,-0.131) -- (-0.447,-0.137) -- (-0.437,-0.142) -- (-0.428,-0.147) -- (-0.419,-0.152) -- (-0.410,-0.157) -- (-0.401,-0.162) -- (-0.393,-0.167) -- (-0.385,-0.171) -- (-0.377,-0.176) -- (-0.369,-0.180) -- (-0.362,-0.184) -- (-0.355,-0.189) -- (-0.348,-0.193) -- (-0.341,-0.197) -- (-0.334,-0.201) -- (-0.327,-0.204) -- (-0.321,-0.208) -- (-0.314,-0.212) -- (-0.308,-0.216) -- (-0.302,-0.219) -- (-0.296,-0.223) -- (-0.290,-0.226) -- (-0.284,-0.230) -- (-0.278,-0.233) -- (-0.272,-0.237) -- (-0.267,-0.240) -- (-0.261,-0.243) -- (-0.255,-0.247) -- (-0.250,-0.250) -- (-0.245,-0.253) -- (-0.239,-0.257) -- (-0.234,-0.260) -- (-0.229,-0.263) -- (-0.223,-0.266) -- (-0.218,-0.269) -- (-0.213,-0.272) -- (-0.208,-0.276) -- (-0.203,-0.279) -- (-0.197,-0.282) -- (-0.192,-0.285) -- (-0.187,-0.288) -- (-0.182,-0.291) -- (-0.177,-0.295) -- (-0.172,-0.298) -- (-0.167,-0.301) -- (-0.162,-0.304) -- (-0.157,-0.307) -- (-0.151,-0.310) -- (-0.146,-0.314) -- (-0.141,-0.317) -- (-0.136,-0.320) -- (-0.131,-0.323) -- (-0.125,-0.327) -- (-0.120,-0.330) -- (-0.115,-0.333) -- (-0.109,-0.337) -- (-0.104,-0.340) -- (-0.099,-0.344) -- (-0.093,-0.347) -- (-0.088,-0.351) -- (-0.082,-0.355) -- (-0.076,-0.358) -- (-0.070,-0.362) -- (-0.065,-0.366) -- (-0.059,-0.370) -- (-0.053,-0.374) -- (-0.046,-0.378) -- (-0.040,-0.382) -- (-0.034,-0.386) -- (-0.027,-0.390) -- (-0.021,-0.395) -- (-0.014,-0.399) -- (-0.007,-0.404) -- (-0.000,-0.408) -- (0.007,-0.413) -- (0.015,-0.418) -- (0.022,-0.423) -- (0.030,-0.428) -- (0.038,-0.434) -- (0.046,-0.439) -- (0.055,-0.445) -- (0.063,-0.451) -- (0.072,-0.457) -- (0.082,-0.464) -- (0.091,-0.470) -- (0.101,-0.477) -- (0.112,-0.485) -- (0.123,-0.492) -- (0.134,-0.500) -- (0.146,-0.508) -- (0.158,-0.517) -- (0.171,-0.526) -- (0.185,-0.536) -- (0.199,-0.546) -- (0.214,-0.557) -- (0.230,-0.568) -- (0.247,-0.581) -- (0.264,-0.594) -- (0.284,-0.608) -- (0.304,-0.623) -- (0.326,-0.640) -- (0.350,-0.658) -- (0.375,-0.677) -- (0.403,-0.699) -- (0.434,-0.723) -- (0.468,-0.749) -- (0.506,-0.779) -- (0.548,-0.813) -- (0.596,-0.852) -- (0.652,-0.897) -- (0.716,-0.950) -- (0.793,-1.015) -- (0.887,-1.096) -- (1.006,-1.199) -- (1.165,-1.340);
\draw[emph, primary] (1.866,-0.500) -- (1.626,-0.405) -- (1.454,-0.336) -- (1.324,-0.281) -- (1.220,-0.237) -- (1.135,-0.200) -- (1.064,-0.169) -- (1.003,-0.141) -- (0.950,-0.117) -- (0.903,-0.095) -- (0.862,-0.075) -- (0.825,-0.058) -- (0.791,-0.041) -- (0.761,-0.027) -- (0.733,-0.013) -- (0.707,-0.000);
\draw[emph, accent] (-1.431,1.201) -- (-1.356,1.098) -- (-1.304,1.019) -- (-1.269,0.956) -- (-1.245,0.905) -- (-1.231,0.862) -- (-1.225,0.826) -- (-1.226,0.796) -- (-1.234,0.771) -- (-1.249,0.751) -- (-1.271,0.734) -- (-1.301,0.721) -- (-1.339,0.712) -- (-1.389,0.708) -- (-1.452,0.708) -- (-1.532,0.715) -- (-1.639,0.730) -- (-1.783,0.757);
\draw[emph, accent] (1.431,-1.201) -- (1.356,-1.098) -- (1.304,-1.019) -- (1.269,-0.956) -- (1.245,-0.905) -- (1.231,-0.862) -- (1.225,-0.826) -- (1.226,-0.796) -- (1.234,-0.771) -- (1.249,-0.751) -- (1.271,-0.734) -- (1.301,-0.721) -- (1.339,-0.712) -- (1.389,-0.708) -- (1.452,-0.708) -- (1.532,-0.715) -- (1.639,-0.730) -- (1.783,-0.757);
\node[lab, note] at (0,-2.3) {$c=6$: hyperbolas};
\end{scope}
\end{tikzpicture}
\end{center}
```

The curves $\mathbf x^{\mathsf T}S\mathbf x=1$ (blue) and $=-1$ (red) for $S=\begin{bmatrix}2&4\\4&c\end{bmatrix}$ of @exm-positive-definite-threshold. Above the threshold $c=8$ the form is positive and the curve closes up; at $c=8$ it is zero along $x=-2y$; below it the form takes both signs.

:::

::: {#exm-second-difference-positive-definite .example name="The second difference matrix"}

$S=\begin{bmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{bmatrix}$ has upper-left determinants $2,3,4$ and pivots $2,\frac32,\frac43$, all positive. Its eigenvalues are $2-\sqrt2$, $2$, $2+\sqrt2$. Completing squares,
$$\begin{aligned}
\mathbf{x}^{\mathsf T}S\mathbf{x}&=2\big(x_1-\tfrac12x_2\big)^2\\
&\quad+\tfrac32\big(x_2-\tfrac23x_3\big)^2+\tfrac43x_3^2,
\end{aligned}$$
with the pivots as coefficients and the multipliers inside the squares.

:::

::: {#fig-positive-definite-matrices-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,1.100) rectangle (0.550,1.650);
\node[lab] at (0.275,1.375) {$2$};
\draw[cell frame] (0.550,1.100) rectangle (1.100,1.650);
\node[lab] at (0.825,1.375) {$-1$};
\draw[cell frame] (1.100,1.100) rectangle (1.650,1.650);
\draw[cell frame] (0.000,0.550) rectangle (0.550,1.100);
\node[lab] at (0.275,0.825) {$-1$};
\draw[cell frame] (0.550,0.550) rectangle (1.100,1.100);
\node[lab] at (0.825,0.825) {$2$};
\draw[cell frame] (1.100,0.550) rectangle (1.650,1.100);
\node[lab] at (1.375,0.825) {$-1$};
\draw[cell frame] (0.000,-0.000) rectangle (0.550,0.550);
\draw[cell frame] (0.550,-0.000) rectangle (1.100,0.550);
\node[lab] at (0.825,0.275) {$-1$};
\draw[cell frame] (1.100,-0.000) rectangle (1.650,0.550);
\node[lab] at (1.375,0.275) {$2$};
\node[lab, note] at (0.825,-0.350) {$S$};
\draw[->] (1.9,0.825) -- (2.9,0.825) node[midway, above, lab, tick] {eliminate};
\draw[hl cell] (3.100,1.100) rectangle (3.650,1.650);
\node[lab] at (3.375,1.375) {$2$};
\draw[cell frame] (3.650,1.100) rectangle (4.200,1.650);
\node[lab] at (3.925,1.375) {$-1$};
\draw[cell frame] (4.200,1.100) rectangle (4.750,1.650);
\draw[cell frame] (3.100,0.550) rectangle (3.650,1.100);
\draw[hl cell] (3.650,0.550) rectangle (4.200,1.100);
\node[lab] at (3.925,0.825) {$\frac32$};
\draw[cell frame] (4.200,0.550) rectangle (4.750,1.100);
\node[lab] at (4.475,0.825) {$-1$};
\draw[cell frame] (3.100,-0.000) rectangle (3.650,0.550);
\draw[cell frame] (3.650,-0.000) rectangle (4.200,0.550);
\draw[hl cell] (4.200,-0.000) rectangle (4.750,0.550);
\node[lab] at (4.475,0.275) {$\frac43$};
\node[lab, note] at (3.925,-0.350) {pivots $2,\frac32,\frac43$};
\node[lab, anchor=west, align=left] at (5.2,0.825) {upper-left determinants $2,3,4$\\pivot $k$ $=\det S_k/\det S_{k-1}$:\\$\frac21,\ \frac32,\ \frac43$};
\end{tikzpicture}
\end{center}
```

Two tests at once for the second difference matrix: the pivots are ratios of consecutive upper-left determinants, so all pivots are positive exactly when all those determinants are.

:::

<!-- Merged 2026-11-20 (owner): the block thm-second-derivative-test was removed in favour of thm-second-derivative-test-several in math/analysis/differentiation/second-derivatives; its use of the smallest eigenvalue is kept there as an alternative in step 1. -->

::: {#cor-positive-definite-hessian-minimum .corollary name="Positive definite Hessian gives a minimum"}

If $f:\mathbb{R}^n\to\mathbb{R}$ is twice continuously differentiable, $\nabla f(\mathbf{x}_0)=\mathbf{0}$ and the matrix of second derivatives $H=\big[\partial^2f/\partial x_i\partial x_j(\mathbf{x}_0)\big]$ is positive definite, then $f$ has a strict local minimum at $\mathbf{x}_0$.

:::

::: {.proof}

This is part 1 of @thm-second-derivative-test-several; the steps are:

1. By Taylor's theorem and $\nabla f(\mathbf{x}_0)=\mathbf{0}$,
$$\begin{aligned}
&f(\mathbf{x}_0+\mathbf{h})-f(\mathbf{x}_0)\\
&\quad=\tfrac12\mathbf{h}^{\mathsf T}H\mathbf{h}+o(\lVert\mathbf{h}\rVert^2).
\end{aligned}$$

2. The eigenvalues of $H$ are positive (@thm-positive-definite-tests), so with $\mathbf{y}=Q^{\mathsf T}\mathbf{h}$ we get $\mathbf{h}^{\mathsf T}H\mathbf{h}=\sum\lambda_iy_i^2\ge\lambda_{\min}\lVert\mathbf{h}\rVert^2$ with $\lambda_{\min}>0$.

3. Hence $f(\mathbf{x}_0+\mathbf{h})-f(\mathbf{x}_0)\ge\big(\tfrac12\lambda_{\min}-o(1)\big)\lVert\mathbf{h}\rVert^2>0$ for all small $\mathbf{h}\ne\mathbf{0}$.

:::

::: {#prp-positive-definite-ellipsoid .proposition name="The level set of a positive definite form"}

Let $S=Q\Lambda Q^{\mathsf T}$ be positive definite with eigenvalues $\lambda_i$ and orthonormal eigenvectors $\mathbf{q}_i$. The set $\mathbf{x}^{\mathsf T}S\mathbf{x}=1$ is an ellipse (ellipsoid for $n>2$). Its axes point along the $\mathbf{q}_i$ and have half-lengths $1/\sqrt{\lambda_i}$.

:::

::: {.proof}

1. Put $\mathbf{y}=Q^{\mathsf T}\mathbf{x}$. The equation becomes $\sum\lambda_iy_i^2=1$, as in the proof of @thm-positive-definite-tests.

2. All $\lambda_i>0$, so this is the equation $\sum\big(y_i\sqrt{\lambda_i}\big)^2=1$ of an ellipsoid with half-lengths $1/\sqrt{\lambda_i}$ along the coordinate axes $\mathbf{e}_i$ of $\mathbf{y}$.

3. $Q$ is orthogonal, so $\mathbf{x}=Q\mathbf{y}$ is a rotation or reflection. It carries $\mathbf{e}_i$ to $\mathbf{q}_i$ and keeps lengths, so the axes lie along the $\mathbf{q}_i$ with the same half-lengths.

:::

::: {#fig-positive-definite-matrices-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=2.2]
\draw[->] (-1.2,0) -- (1.3,0) node[lab, right] {$x_1$};
\draw[->] (0,-1.1) -- (0,1.2) node[lab, above] {$x_2$};
\fill[tintA, rotate=45] (0,0) ellipse (0.577 and 1);
\draw[emph, primary, rotate=45] (0,0) ellipse (0.577 and 1);
\draw[->, hl] (0,0) -- (45:0.577);
\node[lab, right] at (45:0.6) {$\frac1{\sqrt3}$};
\draw[->, hl] (0,0) -- (135:1) node[lab, above left] {$1$};
\end{tikzpicture}
\end{center}
```

The ellipse $\mathbf x^{\mathsf T}S\mathbf x=1$ for $S=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ with eigenvalues $3$ and $1$. The axes follow the eigenvectors $(1,1)$ and $(-1,1)$, and the larger eigenvalue gives the shorter half-axis $1/\sqrt3$.

:::
