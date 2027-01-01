<!-- 2027-01-01: our own toy model and rewards, computed by a script. -->

::: {#exm-grpo-and-reasoning-rl-one-step .example name="One GRPO step on a two-token model" level="easy"}

*Problem:* The model has one pair of logits $z=(z_a,z_b)$, used at every position, and starts at $z=(0,0)$. It samples the group $a$, $bb$, $ab$, $b$ with rewards $1,0,1,0$. Take one step of gradient ascent with $\eta=1$, advantages as in the CS336 programs (sample standard deviation, $\delta=10^{-6}$) and sequence normalisation. Then evaluate the same four samples again with the clipped objective, $\varepsilon=0.2$.

*Solution:*

1. $\mu=0.5$ and $\sigma=0.5774$, so $A=(0.866,-0.866,0.866,-0.866)$. Dividing by $G$ instead would give $\sigma=0.5$ and $A=\pm1$.

2. $\nabla_z\log\pi(\text{token})$ is the one-hot vector of the token minus $\pi=(0.5,0.5)$. The *score sum* adds it over the tokens of a response. The last column is $A\cdot(\text{score sum})/(4|y|)$.

| $y$ | $A$ | score sum | part of $\hat g$ |
|---|---|---|---|
| $a$ | 0.866 | (0.5, −0.5) | (0.1083, −0.1083) |
| $bb$ | −0.866 | (−1, 1) | (0.1083, −0.1083) |
| $ab$ | 0.866 | (0, 0) | (0, 0) |
| $b$ | −0.866 | (−0.5, 0.5) | (0.1083, −0.1083) |

3. $\hat g=(0.3248,-0.3248)$, so the new logits are $z=(0.3248,-0.3248)$ and $\pi=(0.6569,0.3431)$.

4. The old policy is $\pi_0=(0.5,0.5)$. The token ratios are $w_a=1.314$ and $w_b=0.6862$.

5. A token term is $\min(Aw,\ A\operatorname{clip}(w,0.8,1.2))$. It has a gradient only if $w<1.2$ for $A\ge0$, or $w>0.8$ for $A<0$.

| $y$ | token terms | gradient | mean |
|---|---|---|---|
| $a$ | 1.0392 | no | 1.0392 |
| $bb$ | −0.6928, −0.6928 | no, no | −0.6928 |
| $ab$ | 1.0392, 0.5943 | no, yes | 0.8167 |
| $b$ | −0.6928 | no | −0.6928 |

6. The objective is the average of the four means, $0.1176$, and the loss is $-0.1176$.

7. GSPO takes one ratio per response, the geometric mean $s$ of its token ratios, and one term $\min(As,\ A\operatorname{clip}(s,0.8,1.2))$.

| $y$ | $s$ | term | gradient |
|---|---|---|---|
| $a$ | 1.314 | 1.0392 | no |
| $bb$ | 0.6862 | −0.6928 | no |
| $ab$ | 0.9495 | 0.8223 | yes |
| $b$ | 0.6862 | −0.6928 | no |

8. The GSPO loss is $-0.1190$.

9. For the KL estimator of @prp-kl-estimator take $p=(0.5,0.5)$ and $q=(0.8,0.2)$. The values of $q/p-\log(q/p)-1$ at the two tokens are $0.1300$ and $0.3163$. Their mean under $p$ is $0.2231=\mathrm{KL}(p\,\|\,q)$.

:::
