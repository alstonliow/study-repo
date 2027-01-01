<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-variational-autoencoders-step .example name="One training step in one dimension"}

*Problem:* Take $x=1$, latent dimension $1$ and $\sigma^2=1$. The encoder returns $q=0.5$ and $u=\log0.25$, the drawn noise is $\xi=1$, and the decoder is $g(z)=wz$ with $w=2$. Compute the loss of the training algorithm, its gradient in $q$, $u$, $w$, and one step with rate $0.1$.

*Solution:*

1. $z=q+e^{u/2}\xi=0.5+0.5=1$ and $g(z)=2$.

2. The reconstruction term is $\tfrac12(x-g(z))^2=0.5$. The KL term of @prp-gaussian-kl is $\tfrac12(e^u+q^2-1-u)=0.4431$. The loss is $0.9431$.

3. With $r=g(z)-x=1$, the gradients are

$$
\begin{aligned}
\frac{\partial}{\partial q}&=r\,w+q=2.5,\\
\frac{\partial}{\partial u}&=r\,w\,\frac{e^{u/2}\xi}{2}+\frac{e^u-1}{2}=0.5-0.375=0.125,\\
\frac{\partial}{\partial w}&=r\,z=1.
\end{aligned}
$$

4. The step gives $q=0.25$, $u=-1.399$, $w=1.9$.

5. With the same $\xi$ the new values are $z=0.7469$, reconstruction $0.0878$, KL $0.3541$ and loss $0.4419$.

:::
