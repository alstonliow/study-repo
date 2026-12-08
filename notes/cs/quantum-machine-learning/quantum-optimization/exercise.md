::: {.problem #prob-dewolfqc-19-q6 origin="external" source="dewolfqc-19-q6"}
This exercise is about efficiently finding the gradient $\nabla f(z)$ of a function $f:\mathbb{R}^d\to\mathbb{R}$ at a point $z\in\mathbb{R}^d$. The gradient is the $d$-dimensional real vector of the $d$ partial derivatives $\partial f/\partial x_i$, evaluated at the point $z$.

(a) Let $f(x)=a+bx$ be a linear (strictly speaking, affine-linear) function from $\mathbb{R}$ to $\mathbb{R}$, where the real number $b\in[0,1)$ can be written with $n$ bits of precision. Suppose we have a unitary $O_f$ that maps $|x,0\rangle\to|x,f(x)\rangle$ (assume we have enough qubits to write down $x$ and $f(x)$).
    Give a quantum algorithm to compute $b$ using one application of $O_f$ and one application of $O_f^{-1}$, and some  unitaries that do not depend on $f$.

(b) Let $f(x_1,\ldots,x_d)=a+b_1x_1+\cdots+b_dx_d$ be a linear function from $\mathbb{R}^d$ to $\mathbb{R}$, where $a,b_1,\ldots,b_d\in\mathbb{R}$. Show that the gradient $\nabla f(z)$ is equal to $(b_1,\ldots,b_d)$ for every $z\in\mathbb{R}^d$.

(c) Assume that for the function $f$ in (b), each coefficient $b_k$ is $\in[0,1)$ and can be written with $n$ bits of precision. Suppose we have a unitary $O_f$ that maps $|x_1,\ldots,x_d,0\rangle\to|x_1,\ldots,x_d,f(x_1,\ldots,x_d)\rangle$. Give a quantum algorithm that computes the gradient $\nabla f(z)$ using one application of $O_f$ and $O_f^{-1}$, and some  unitaries that do not depend on $f$.

*Comment: The quantum algorithm of (c) is somewhat reminiscent of the Bernstein-Vazirani algorithm (@sec-cs-quantum-algorithms-bernstein-vazirani), though that one is for functions over $\mathbb{F}_2^d$ rather than $\mathbb{R}^d$. Variants of the algorithm of (c) can also efficiently approximate the gradient of a sufficiently smooth *non-linear* function $f:\mathbb{R}^d\to\mathbb{R}$ at a given point $z\in\mathbb{R}^d$, since a smooth $f$ can be well-approximated around $z$ by a linear function whose coefficients are the entries of $\nabla f(z)$.
The algorithm is due to Jordan  and was further analyzed by Gily\'en et al. .*
:::
