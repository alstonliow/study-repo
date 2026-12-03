::: {.problem #prob-mit1802n-2k-q1 origin="external" source="mit1802n-2k-q1"}
Show that $w=\ln r$, where $r=\sqrt{x^2+y^2}$ is the usual polar coordinate, satisfies the two-dimensional Laplace equation (Notes P (1), without z), if $(x,y)\ne(0,0)$. What's wrong with $(0,0)$?

(The calculation will go faster if you remember that $\ln\sqrt a=\frac12\ln a$.)
:::

::: {.problem #prob-mit1802n-2k-q2 origin="external" source="mit1802n-2k-q2"}
For what value(s) of $n$ will $w=(x^2+y^2+z^2)^n$ solve the 3-dimensional Laplace equation (Notes P, (1))? Where have you seen this function in physics?
:::

::: {.problem #prob-mit1802n-2k-q3 origin="external" source="mit1802n-2k-q3"}
The solutions in exercises 2K-1 and 2K-2 have circular and spherical symmetry, respectively. But there are many other solutions. For example

a) find all solutions of the two-dimensional Laplace equation (see 2K-1) of the form
$$w=ax^2+bxy+cy^2$$
and show they can all be written in the form $c_1f_1(x,y)+c_2f_2(x,y)$, where $c_1,c_2$ are arbitrary constants, and $f_1,f_2$ are two particular polynomials — that is, all such solutions are linear combinations of two particular polynomial solutions.

b) Find and derive the analogue of part (a) for all of the cubic polynomial solutions $ax^3+bx^2y+cxy^2+dy^3$ to the two-dimensional Laplace equation.
:::

::: {.problem #prob-mit1802n-2k-q4 origin="external" source="mit1802n-2k-q4"}
Show that the one-dimensional wave equation (Notes P, (4), first equation) is satisfied by any function of the form
$$w=f(x+ct)+g(x-ct),$$
where $f(u)$ and $g(u)$ are arbitrary twice-differentiable functions of one variable.

Take $g(u)=0$, and interpret physically the solution $w=f(x+ct)$. What does $f(x)$ represent? What is the relation of $f(x+ct)$ to it?

Note how this exercise shows that a solution to the wave equation can involve completely arbitrary functions; this is also clear from the remarks about the Laplace equation being solved by any gravitational or electrostatic potential function in a mass- or charge-free region of space.
:::

::: {.problem #prob-mit1802n-2k-q5 origin="external" source="mit1802n-2k-q5"}
Find solutions to the one-dimensional heat equation (Notes P, (5), first equation) having the form
$$w=\sin kx\,e^{rt}\qquad k,r\text{ constants}$$
satisfying the additional conditions for all $t$:
$$w(0,t)=0,\qquad w(1,t)=0 .$$
Interpret your solutions physically. What happens to the temperature as $t\to\infty$?
:::

::: {.problem #prob-mit18s096fin-21-q1 origin="external" source="mit18s096fin-21-q1"}
Derive the solution above by using $\xi=\frac x{\sqrt t}$, and $U(\xi)=t^{1/2}u(x,t)$, and restating the heat equation as an ODE.

*Note (these notes):* "The solution above" is the solution $u_\delta(x,t)=\frac{1}{2\sqrt{\pi t}}e^{-x^2/(4t)}$ ($-\infty<x<\infty$, $t>0$) of the heat equation $\frac{\partial u}{\partial t}=\frac{\partial^2u}{\partial x^2}$ with initial value $u(0,x)=\delta(x)$.
:::
