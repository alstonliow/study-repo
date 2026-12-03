---
title: "The Black–Scholes Model"
sources: [mit18s096fin-19, mit18s096fin-21]
requires: [math/finance/derivatives-pricing/binomial-pricing, math/probability/stochastic-calculus/girsanov-theorem, math/probability/stochastic-calculus/sde-and-pdes, math/probability/distributions/lognormal-distribution]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 19 (replicating portfolio, Black–Scholes equation, risk-neutral valuation, call and put formulas, numerical methods) and Lecture 21 (sections 2 and 3: finite differences, Monte Carlo, trees; heat equation and its fundamental solution), in our own wording; proofs written out in steps. The lecture slide's call formula is garbled; the standard formula is stated and proved here. The example reuses the lecture's S = 80, K = 80, T = 2 with r = 5%, σ = 20% (our choice), computed in Python. -->

In continuous time the binomial argument becomes the Black–Scholes model: the stock follows geometric Brownian motion, continuous trading in stock and money market replicates any European payoff, and prices are discounted expectations under a risk-neutral measure.

::: {#def-black-scholes-market .definition name="Black–Scholes market"}

On a filtered probability space carrying a Brownian motion $W$, the money market is $B_t=e^{rt}$ and the stock follows geometric Brownian motion
$$dS_t=\mu S_t\,dt+\sigma S_t\,dW_t,\qquad S_0>0,$$
with constants $r$, $\mu$ and $\sigma>0$ (@exm-geometric-brownian-motion). A *self-financing strategy* holds $a_t$ shares and $b_t$ units of money market, with value $V_t=a_tS_t+b_tB_t$ changing only through price moves: $dV_t=a_t\,dS_t+b_t\,dB_t$.

:::

::: {#thm-black-scholes-pde .theorem name="Black–Scholes equation"}

Let $f(t,s)$ be $C^{1,2}$ on $[0,T)\times(0,\infty)$ and satisfy
$$\frac{\partial f}{\partial t}+rs\frac{\partial f}{\partial s}+\frac12\sigma^2s^2\frac{\partial^2f}{\partial s^2}-rf=0,\qquad f(T,s)=g(s).$$
Then the self-financing strategy $a_t=\frac{\partial f}{\partial s}(t,S_t)$, $b_t=\big(f(t,S_t)-a_tS_t\big)/B_t$ has value $V_t=f(t,S_t)$ and replicates the payoff $g(S_T)$; so the arbitrage-free price of the claim at time $t$ is $f(t,S_t)$. The drift $\mu$ does not enter.

:::

::: {.proof}

1. By Itô's formula (@thm-ito-formula), with $d\langle S\rangle_t=\sigma^2S_t^2dt$,
$$df(t,S_t)=\Big(f_t+\tfrac12\sigma^2S_t^2f_{ss}\Big)dt+f_s\,dS_t .$$

2. The proposed strategy has $V_t=a_tS_t+b_tB_t=f(t,S_t)$ by the choice of $b_t$.

3. It is self-financing iff $df(t,S_t)=a_t\,dS_t+b_t\,dB_t=f_s\,dS_t+r\big(f-S_tf_s\big)dt$, using $dB_t=rB_tdt$.

4. Comparing with step 1, this holds iff $f_t+\tfrac12\sigma^2S_t^2f_{ss}=r(f-S_tf_s)$, which is the PDE. The $dS_t$ terms match identically, which is why $\mu$ (hidden in $dS_t$) drops out.

5. At $T$ the value is $f(T,S_T)=g(S_T)$. Two strategies with the same final value must have the same value earlier, or an arbitrage exists; so $f(t,S_t)$ is the price.

:::

The hedge ratio $a_t=\partial f/\partial s$ is the option's *delta*: holding delta shares against a short option removes the $dW$ risk instantaneously, so the hedged position must earn the riskless rate, which is the PDE.

::: {#thm-risk-neutral-valuation .theorem name="Risk-neutral valuation"}

Let $Q$ be the measure with $\frac{dQ}{dP}\big|_{\mathcal F_T}=\exp\big(-\theta W_T-\tfrac12\theta^2T\big)$, $\theta=(\mu-r)/\sigma$. Then $W^Q_t=W_t+\theta t$ is a $Q$-Brownian motion, $dS_t=rS_t\,dt+\sigma S_t\,dW^Q_t$, the discounted price $e^{-rt}S_t$ is a $Q$-martingale, and the solution of the Black–Scholes equation is
$$f(t,s)=e^{-r(T-t)}E^Q\big[g(S_T)\mid S_t=s\big].$$

:::

::: {.proof}

1. Girsanov's theorem (@sec-math-probability-stochastic-calculus-girsanov-theorem) with the constant drift $\theta$ says $W^Q$ is a Brownian motion under $Q$. Substituting $dW_t=dW^Q_t-\theta dt$ gives $dS_t=(\mu-\sigma\theta)S_tdt+\sigma S_tdW^Q_t=rS_tdt+\sigma S_tdW^Q_t$.

2. By Itô's formula $d(e^{-rt}S_t)=\sigma e^{-rt}S_t\,dW^Q_t$; this stochastic exponential is a true martingale, since $e^{-rt}S_t=S_0\exp(\sigma W^Q_t-\tfrac12\sigma^2t)$ has $E^Q$ equal to $S_0$ at all times.

3. Under $Q$, $S$ solves an SDE with generator $rs\partial_s+\tfrac12\sigma^2s^2\partial_s^2$, so the Feynman–Kac formula (@sec-math-probability-stochastic-calculus-sde-and-pdes) identifies the solution of the PDE, with discounting at rate $r$, as the stated conditional expectation (for payoffs of polynomial growth).

:::

::: {#thm-black-scholes-formula .theorem name="Black–Scholes formula"}

With $\tau=T-t$,
$$d_{1,2}=\frac{\log(s/K)+(r\pm\tfrac12\sigma^2)\tau}{\sigma\sqrt\tau},$$
the prices at time $t$ and stock price $s$ of a European call and put with strike $K$ and maturity $T$ are
$$C(t,s)=s\,\Phi(d_1)-Ke^{-r\tau}\Phi(d_2),\qquad P(t,s)=Ke^{-r\tau}\Phi(-d_2)-s\,\Phi(-d_1),$$
and the delta of the call is $\partial C/\partial s=\Phi(d_1)$.

:::

::: {.proof}

1. Under $Q$, $S_T=s\exp\big((r-\tfrac12\sigma^2)\tau+\sigma\sqrt\tau Z\big)$ with $Z\sim N(0,1)$ independent of $\mathcal F_t$, by step 1 of the previous proof.

2. $S_T>K$ iff $Z>-d_2$. Hence $E^Q[K\mathbf 1\{S_T>K\}]=KP(Z>-d_2)=K\Phi(d_2)$.

3. $E^Q[S_T\mathbf 1\{S_T>K\}]=se^{r\tau}\int_{-d_2}^\infty e^{\sigma\sqrt\tau z-\sigma^2\tau/2}\varphi(z)dz=se^{r\tau}\int_{-d_2}^\infty\varphi(z-\sigma\sqrt\tau)dz=se^{r\tau}\Phi(d_2+\sigma\sqrt\tau)$, by completing the square; and $d_2+\sigma\sqrt\tau=d_1$.

4. $C=e^{-r\tau}E^Q(S_T-K)^+=e^{-r\tau}\big(se^{r\tau}\Phi(d_1)-K\Phi(d_2)\big)$, the call formula.

5. The put follows from put–call parity (@prp-put-call-parity), using $1-\Phi(x)=\Phi(-x)$.

6. Differentiating, $\partial C/\partial s=\Phi(d_1)+\big(s\varphi(d_1)-Ke^{-r\tau}\varphi(d_2)\big)\partial d_1/\partial s$, and $s\varphi(d_1)=Ke^{-r\tau}\varphi(d_2)$ (expand $d_1^2-d_2^2=2\log(s/K)+2r\tau$), so the bracket vanishes.

:::

::: {#exm-black-scholes-call .example name="A two-year at-the-money call"}

With $s=K=80$, $\tau=2$, $r=5\%$, $\sigma=20\%$: $d_1=(0.1+0.04)/(0.2\sqrt2)\approx0.495$, $d_2\approx0.212$, so $C\approx80\cdot0.690-80e^{-0.1}\cdot0.584\approx12.90$, and by parity $P\approx12.90-80+72.39\approx5.29$. The replicating portfolio holds $0.690$ shares, financed partly by borrowing $80\cdot0.690-12.90\approx42.28$.

:::

::: {#fig-black-scholes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.04cm,y=0.04cm]
\draw[->, muted] (0,0) -- (170,0) node[lab, right] {$s$};
\draw[->, muted] (0,0) -- (0,95) node[lab, above] {value};
\foreach \x in {40,80,120,160} \node[tick, below] at (\x,0) {$\x$};
\draw[emph, faint] (0,0) -- (80,0) -- (160,80);
\draw[emph, primary] plot[smooth] coordinates {(20,0.00) (30,0.00) (40,0.10) (50,0.76) (60,2.82) (70,6.87) (80,12.90) (90,20.49) (100,29.12) (110,38.38) (120,48.00) (130,57.80) (140,67.71) (150,77.66) (160,87.64)};
\node[lab, primary, anchor=west] at (125,70) {$C(0,s)$, $\tau=2$};
\node[lab, anchor=west] at (125,35) {payoff $(s-80)^+$};
\end{tikzpicture}
\end{center}
```

The Black–Scholes call price two years before maturity (strike $80$, $r=5\%$, $\sigma=20\%$) lies above the payoff: the option's time value. Its slope, the delta $\Phi(d_1)$, rises from $0$ to $1$.

:::

::: {#prp-black-scholes-heat-equation .proposition name="Reduction to the heat equation"}

The substitution $s=Ke^x$, $\tau=T-t$, $f(t,s)=e^{\alpha x+\beta\tau}u(x,\tfrac12\sigma^2\tau)$ with $k=2r/\sigma^2$, $\alpha=-\tfrac12(k-1)$, $\beta=-\tfrac14(k+1)^2\cdot\tfrac12\sigma^2$ turns the Black–Scholes equation into the heat equation $u_\vartheta=u_{xx}$. Its solution for initial data $u_0$ is
$$u(x,\vartheta)=\int_{-\infty}^\infty\frac1{2\sqrt{\pi\vartheta}}e^{-(x-y)^2/(4\vartheta)}u_0(y)\,dy .$$

:::

::: {.proof}

1. With $x=\log(s/K)$ the operator $s\partial_s$ becomes $\partial_x$ and $s^2\partial_s^2$ becomes $\partial_x^2-\partial_x$; with $\tau=T-t$, $\partial_t=-\partial_\tau$. The equation becomes $f_\tau=\tfrac12\sigma^2f_{xx}+(r-\tfrac12\sigma^2)f_x-rf$, with constant coefficients.

2. Rescaling time by $\vartheta=\tfrac12\sigma^2\tau$ gives $f_\vartheta=f_{xx}+(k-1)f_x-kf$.

3. Put $f=e^{\alpha x+\gamma\vartheta}u$. Then $f_\vartheta=e^{\cdot}(\gamma u+u_\vartheta)$, $f_x=e^{\cdot}(\alpha u+u_x)$, $f_{xx}=e^{\cdot}(\alpha^2u+2\alpha u_x+u_{xx})$. The $u_x$ terms cancel when $2\alpha+(k-1)=0$, and the $u$ terms when $\gamma=\alpha^2+(k-1)\alpha-k=-\tfrac14(k+1)^2$; then $u_\vartheta=u_{xx}$. (So $\beta\tau=\gamma\vartheta$.)

4. The kernel $\frac1{2\sqrt{\pi\vartheta}}e^{-x^2/(4\vartheta)}$ is the $N(0,2\vartheta)$ density; differentiating under the integral shows it solves $u_\vartheta=u_{xx}$, and it tends to a point mass at $0$ as $\vartheta\downarrow0$. Superposing translates weighted by $u_0$ gives the solution with $u(\cdot,0)=u_0$ for continuous $u_0$ of at most exponential growth.

:::

Numerical methods. For payoffs and models without closed forms, prices are computed by (1) *finite differences* on a grid in $(t,s)$, marching the PDE backwards from the payoff; (2) *trees*, the binomial recursion of @thm-multi-period-binomial, which is an explicit finite-difference scheme; and (3) *Monte Carlo*: simulate many paths of $S$ under $Q$ (exactly, or by an Euler scheme for a general SDE), average the discounted payoffs, and quote the standard error, which falls like $1/\sqrt{\text{paths}}$.
