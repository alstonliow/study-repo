---
title: "Bayesian Revenue Maximization and Virtual Valuations"
sources: [cs364a-5]
requires: [cs/agt/myerson-lemma/myersons-lemma]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 5, in our own wording; proofs written out in steps. -->

The Vickrey auction maximizes surplus. A seller usually cares about *revenue*, and no mechanism maximizes revenue for all valuation profiles at once: a seller who posts price $r$ to a single bidder earns $r$ if $v\ge r$ and nothing otherwise, and no $r$ is best for every $v$. We therefore assume the seller has a prior over the valuations.

::: {#def-bayesian-setting .definition name="Bayesian setting"}

The valuation $v_i$ of bidder $i$ is drawn independently from a distribution $F_i$ on $[0,v_{\max}]$ with density $f_i>0$. The distributions are known to the seller and the bidders (but not the draws). A mechanism is *revenue-optimal* if, among all DSIC mechanisms, it maximizes the expected revenue $\mathbb{E}_{\mathbf v}\bigl[\sum_ip_i(\mathbf v)\bigr]$. When the distributions are identical, the bidders are *i.i.d.*

:::

::: {#exm-revenue-single-bidder .example name="One bidder"}

With one bidder and value $v\sim F$, a DSIC mechanism is a posted price $r$ and earns $r\,(1-F(r))$. The maximizer is the *monopoly price*. For the uniform distribution on $[0,1]$, $r(1-r)$ is maximized at $r=\tfrac12$ with revenue $\tfrac14$.

:::

::: {#exm-revenue-vickrey-reserve .example name="Two bidders, uniform values"}

Let $v_1,v_2$ be i.i.d. uniform on $[0,1]$. The Vickrey auction earns $\mathbb{E}[\min(v_1,v_2)]=\tfrac13$. Add a *reserve price* $\tfrac12$ (the item is sold only if some bid is at least $\tfrac12$, and the price is the larger of the second bid and $\tfrac12$):

1. Both below $\tfrac12$ (probability $\tfrac14$): revenue $0$.
2. Exactly one above (probability $\tfrac12$): price $\tfrac12$, contributing $\tfrac12\cdot\tfrac12=\tfrac14$.
3. Both above (probability $\tfrac14$): price is $\mathbb{E}[\min]=\tfrac12+\tfrac12\cdot\tfrac13=\tfrac23$, contributing $\tfrac14\cdot\tfrac23=\tfrac16$.

The total is $\tfrac14+\tfrac16=\tfrac5{12}>\tfrac13$. The reserve loses the item sometimes but raises the price whenever it is sold.

:::

## Virtual valuations

::: {#def-virtual-valuation .definition name="Virtual valuation, regular distribution"}

For a distribution $F$ with density $f$, the *virtual valuation* is
$$
\varphi(v)=v-\frac{1-F(v)}{f(v)} .
$$
$F$ is *regular* if $\varphi$ is strictly increasing.

:::

The virtual valuation is the valuation minus an "information rent" that the seller must leave to the bidder so that it reports truthfully. For the uniform distribution on $[0,a]$, $\varphi(v)=2v-a$; for the exponential distribution with rate $\lambda$, $\varphi(v)=v-1/\lambda$. Both are regular.

::: {#thm-revenue-virtual-welfare .theorem name="Expected revenue equals expected virtual welfare"}

Let $(\mathbf x,\mathbf p)$ be a DSIC mechanism in a single-parameter environment with $p_i(0,\mathbf v_{-i})=0$, and let the valuations be independent with densities. Then for every bidder $i$,
$$
\mathbb{E}_{\mathbf v}\bigl[p_i(\mathbf v)\bigr]=\mathbb{E}_{\mathbf v}\bigl[\varphi_i(v_i)\,x_i(\mathbf v)\bigr],
$$
so the expected revenue equals the expected *virtual welfare* $\mathbb{E}\bigl[\sum_i\varphi_i(v_i)x_i(\mathbf v)\bigr]$.

:::

::: {.proof}

Fix $i$ and $\mathbf v_{-i}$, and write $x(v)=x_i(v,\mathbf v_{-i})$, $F=F_i$, $f=f_i$. By Myerson's lemma (@thm-myerson-lemma) $p(v)=v\,x(v)-\int_0^vx(z)\,dz$.

1. Take the expectation over $v_i\sim F$:
$$
\int_0^{v_{\max}}p(v)f(v)\,dv=\int_0^{v_{\max}}v\,x(v)f(v)\,dv-\int_0^{v_{\max}}f(v)\int_0^vx(z)\,dz\,dv .
$$

2. Swap the order of integration in the last term (the region is $0\le z\le v\le v_{\max}$):
$$
\int_0^{v_{\max}}x(z)\int_z^{v_{\max}}f(v)\,dv\,dz=\int_0^{v_{\max}}x(z)\bigl(1-F(z)\bigr)dz .
$$

3. Hence the expected payment is $\int_0^{v_{\max}}x(v)\bigl(vf(v)-(1-F(v))\bigr)dv=\int_0^{v_{\max}}\varphi(v)\,x(v)f(v)\,dv$.

4. Taking the expectation over $\mathbf v_{-i}$ gives the claim.

:::

::: {#fig-revenue-and-virtual-valuations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=4cm,y=1.6cm]
\draw[->] (0,0)--(1.1,0) node[right,lab] {$v$};
\draw[->] (0,-1.1)--(0,1.2) node[above,lab] {$\varphi(v)$};
\draw[bold] (0,-1)--(1,1);
\draw[dashed,faint] (0.5,0)--(0.5,-0.15);
\node[tick] at (0.5,-0.3) {$\tfrac12$};
\node[tick] at (1,-0.3) {$1$};
\node[lab,right] at (0.7,0.2) {$\varphi(v)=2v-1$};
\end{tikzpicture}
\end{center}
```

Virtual valuation of the uniform distribution on $[0,1]$. It is negative below $\tfrac12$: selling below the monopoly price $\tfrac12$ reduces expected revenue.

:::
