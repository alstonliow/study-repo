::: {.problem #prob-dewolfqc-21-q9 origin="external" source="dewolfqc-21-q9"}
In this exercise we will see that the argument about concatenating the classical 3-bit code at the end of @sec-cs-quantum-error-correction-classical-error-correction still works if the initial error rate is $p\leq 1/2-\varepsilon$ for some $\varepsilon>0$.

(a) Define the function $f$ as $f(p)=3p^2(1-p)+p^3$. Show that if $p=1/2-\varepsilon$ for some $\varepsilon\in[0,1/6]$, then $f(p)\leq 1/2-(13/9)\varepsilon$.

(b) Show that there is an $m=O(\log(1/\varepsilon))$ such that $m$ levels of concatenation reduce the error to $p_m<1/3$.

(c) Show that $m+k$ levels of concatenation reduce the error to something exponentially small in $2^k$.

(d) How many bits are used to encode one logical bit in the scheme from (c)?
:::
