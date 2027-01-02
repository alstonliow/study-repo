<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-3-q2" status="draft"}
1. **$h(x)=1\{a<x\}$: VC dimension $1$.** One point $x=0$ is shattered ($a=-1$ gives label $1$, $a=1$ gives $0$). For two points $x_1<x_2$ the labelling $(1,0)$ needs $a<x_1$ and $a\ge x_2$, which is impossible.

2. **$h(x)=1\{a<x<b\}$: VC dimension $2$.** The points $0,1$ are shattered: the intervals $(2,3)$, $(-\frac12,\frac12)$, $(\frac12,\frac32)$ and $(-1,2)$ give the labellings $(0,0)$, $(1,0)$, $(0,1)$, $(1,1)$. For three points $x_1<x_2<x_3$ the labelling $(1,0,1)$ is impossible, since an interval that contains $x_1$ and $x_3$ contains $x_2$.

3. **$h(x)=1\{a\sin x>0\}$: VC dimension $1$.** Only the sign of $a$ matters, so the class has just three functions: $1\{\sin x>0\}$, $1\{\sin x<0\}$ and $0$. The point $\pi/2$ is shattered ($a=1$ and $a=-1$). Two points need four labellings, more than three functions can give.

4. **$h(x)=1\{\sin(x+a)>0\}$: VC dimension $2$.**
   - The points $0$ and $\pi/2$ are shattered. Their labels are the signs of $\sin a$ and $\cos a$, and $a=\frac\pi4,\frac{3\pi}4,-\frac\pi4,-\frac{3\pi}4$ give $(1,1)$, $(1,0)$, $(0,1)$, $(0,0)$.
   - No three points are shattered. With $p=(\cos x,\sin x)$ and $w=(\sin a,\cos a)$ we have $\sin(x+a)=w\cdot p$, so $h(x)=1\{w\cdot p>0\}$. Three vectors $p_1,p_2,p_3$ of the plane are linearly dependent: $c_1p_1+c_2p_2+c_3p_3=0$ with not all $c_i=0$, and we may take some $c_i>0$. Suppose $w$ gave label $1$ exactly to the points with $c_i>0$. Then every term of $\sum_ic_i\,(w\cdot p_i)=0$ would be $\ge0$, and the terms with $c_i>0$ would be positive, a contradiction. So this labelling cannot be produced.
:::
