<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-8-q4" status="draft"}
Itô's formula: $df(t,B_t)=\big(f_t+\frac12f_{xx}\big)dt+f_x\,dB_t$.

(a) $d(B_t^3)=3B_t^2\,dB_t+3B_t\,dt$.

(b) $d\sin B_t=\cos B_t\,dB_t-\frac12\sin B_t\,dt$.

(c) With $u=t^3+B_t^2$: $f_t=-3t^2\sin u$, $f_x=-2B_t\sin u$, $f_{xx}=-2\sin u-4B_t^2\cos u$, so
$$d\cos(t^3+B_t^2)=-\big((3t^2+1)\sin u+2B_t^2\cos u\big)dt-2B_t\sin u\,dB_t .$$

(d) $f_x=2xe^{x^2}$, $f_{xx}=(2+4x^2)e^{x^2}$: $d\,e^{B_t^2}=(1+2B_t^2)e^{B_t^2}dt+2B_te^{B_t^2}dB_t$.

(e) By definition of the stochastic integral as a process, $d\int_0^tB_s^2dB_s=B_t^2\,dB_t$.

(f) $d\int_0^tB_s\,ds=B_t\,dt$.

(g) With $d\langle X\rangle_t=\sigma^2dt$: $d(X_t^2)=2X_t\,dX_t+\sigma^2dt=(2\mu X_t+\sigma^2)dt+2\sigma X_t\,dB_t$.
:::
