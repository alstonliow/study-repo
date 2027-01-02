<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs285hw-5-q1" status="draft"}
**1.** Take
$$b(\mathbf s,\mathbf a)=\log\pi_\beta(\mathbf a\mid\mathbf s)-\log\pi(\mathbf a\mid\mathbf s).$$
Then $\mathbb E_{p_\pi}[r+\lambda b]=\mathbb E_{p_\pi}[r]-\lambda\,\mathbb E_{\mathbf s\sim p_\pi}D_{KL}[\pi\,\|\,\pi_\beta]$, the Lagrangian of the constrained problem.

**2.** Assume $\pi(\mathbf a\mid\mathbf s)>0$ wherever $\pi_\beta(\mathbf a\mid\mathbf s)>0$.

1. Change the expectation from $\pi_\beta$ to $\pi$:
$$D_f=\mathbb E_{\pi_\beta}f\Big(\frac{\pi}{\pi_\beta}\Big)=\mathbb E_{\pi}\Big[\frac{\pi_\beta}{\pi}f\Big(\frac{\pi}{\pi_\beta}\Big)\Big].$$

2. So
$$b(\mathbf s,\mathbf a)=-\frac{\pi_\beta(\mathbf a\mid\mathbf s)}{\pi(\mathbf a\mid\mathbf s)}\,f\Big(\frac{\pi(\mathbf a\mid\mathbf s)}{\pi_\beta(\mathbf a\mid\mathbf s)}\Big).$$

3. Check: for $f(x)=x\log x$ this is $-\log(\pi/\pi_\beta)$, the bonus of part 1.

**3.**

1. The probability of a state trajectory is $p_\pi(\tau)=p(\mathbf s_1)\prod_{h=1}^{H-1}p_\pi(\mathbf s_{h+1}\mid\mathbf s_h)$, where the actions are summed out:
$$p_\pi(\mathbf s'\mid\mathbf s)=\sum_{\mathbf a}\pi(\mathbf a\mid\mathbf s)\,p(\mathbf s'\mid\mathbf s,\mathbf a).$$

2. The start distribution cancels, so
$$D_{KL}[p_\pi(\tau)\,\|\,p_{\pi_\beta}(\tau)]=\mathbb E_{\tau\sim p_\pi}\sum_{h=1}^{H-1}\log\frac{p_\pi(\mathbf s_{h+1}\mid\mathbf s_h)}{p_{\pi_\beta}(\mathbf s_{h+1}\mid\mathbf s_h)}.$$

3. This is a sum over time steps, so it is enforced by the bonus $b(\mathbf s,\mathbf a,\mathbf s')=\log p_{\pi_\beta}(\mathbf s'\mid\mathbf s)-\log p_\pi(\mathbf s'\mid\mathbf s)$ (and $0$ at the last step). The factor $H$ between a sum over steps and an average over $p_\pi$ is absorbed into $\lambda$.

4. Average over the next state to remove $\mathbf s'$:
$$b(\mathbf s,\mathbf a)=\mathbb E_{\mathbf s'\sim p(\cdot\mid\mathbf s,\mathbf a)}\Big[\log\sum_{\mathbf a'}\pi_\beta(\mathbf a'\mid\mathbf s)\,p(\mathbf s'\mid\mathbf s,\mathbf a')-\log\sum_{\mathbf a'}\pi(\mathbf a'\mid\mathbf s)\,p(\mathbf s'\mid\mathbf s,\mathbf a')\Big].$$
Its expectation under $p_\pi$ is the same, so it can be added to $r(\mathbf s,\mathbf a)$.
:::
