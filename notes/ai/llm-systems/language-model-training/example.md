<!-- Added 2026-12-29 (path stage 7), our own numbers, computed by a program written from the notes. -->

::: {#exm-language-model-training-steps .example name="Clipping, schedule and AdamW together" level="medium"}

*Problem:* Minimise $L(\boldsymbol\theta)=\frac12(4\theta_1^2+\theta_2^2)$ from $\boldsymbol\theta=(1,-2)$. Use AdamW (@def-adamw) with $\beta_1=0.9$, $\beta_2=0.95$, $\varepsilon=10^{-8}$ and $\lambda=0.1$, clipping at norm $c=1$, and the schedule of @def-warmup-cosine with $t_w=2$, $t_c=6$, $\eta_{\max}=0.1$ and $\eta_{\min}=0.01$. Do four steps.

*Solution:* The gradient is $\mathbf g=(4\theta_1,\theta_2)$.

1. *Rates.* $\eta_1=\frac12\cdot0.1=0.05$ and $\eta_2=0.1$. For $t=3$ the angle is $\frac\pi4$, so $\eta_3=0.01+\frac{1+0.7071}2\cdot0.09=0.08682$. Then $\eta_4=0.055$, $\eta_5=0.02318$ and $\eta_6=0.01$.

2. *Gradients.* All four are longer than $1$ and are clipped.

    | $t$ | $\mathbf g$ | norm | clipped |
    |---|---|---|---|
    | 1 | $4,\ -2$ | $4.472$ | $0.8944,\ -0.4472$ |
    | 2 | $3.780,\ -1.940$ | $4.249$ | $0.8897,\ -0.4566$ |
    | 3 | $3.342,\ -1.821$ | $3.806$ | $0.8782,\ -0.4784$ |
    | 4 | $2.966,\ -1.718$ | $3.428$ | $0.8653,\ -0.5012$ |

3. *Moments and updates.* The moments use the clipped gradients.

    | $t$ | $\mathbf m$ | $\mathbf v$ | new $\boldsymbol\theta$ |
    |---|---|---|---|
    | 1 | $0.08944,\ -0.04472$ | $0.04,\ 0.01$ | $0.9450,\ -1.940$ |
    | 2 | $0.1695,\ -0.08591$ | $0.07758,\ 0.01992$ | $0.8356,\ -1.821$ |
    | 3 | $0.2403,\ -0.1252$ | $0.1123,\ 0.03037$ | $0.7415,\ -1.718$ |
    | 4 | $0.3028,\ -0.1628$ | $0.1441,\ 0.04141$ | $0.6825,\ -1.653$ |

4. *The first step by hand.* After the correction $\hat m_1=0.08944/0.1=0.8944$ and $\hat v_1=0.04/0.05=0.8$, so $\hat m_1/\sqrt{\hat v_1}=1$. With the decay the change is $-0.05\,(1+0.1\cdot1)=-0.055$, and $\theta_1=0.945$.

Clipping hardly changes the first step of AdamW: apart from the decay, that step has size $\eta_1$ in every coordinate anyway. It matters later, because one huge gradient would otherwise stay in $\mathbf m$ and $\mathbf v$ for many steps.

:::
