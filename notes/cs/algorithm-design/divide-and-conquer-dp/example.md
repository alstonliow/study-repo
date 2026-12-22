<!-- Added 2026-12-22 for the animation of the recursion: a concrete layer of the recurrence of @exm-dc-opt-1 on seven numbers, in our own words; checked against the full scan of all split points. -->

::: {#exm-dc-opt-2 .example name="One layer of the squared-sum split" level="easy"}

*Problem:* Split $x=1,1,2,3,1,4,4$ into $k=2$ groups minimising the sum of the squared group sums, as in @exm-dc-opt-1. Compute the second layer $f_2$ with @thm-dc-opt-algorithm.

*Solution:* The prefix sums are $S=0,1,2,4,7,8,12,16$. The first layer is $f_1(p)=S_p^2=1,4,16,49,64,144,256$ for $p=1..7$, and $c(p,i)=(S_i-S_p)^2$. A group has at least one element, so $i\ge 2$ and $1\le p<i$: the call is $\mathrm{solve}(2,7,1,6)$.

1. *Root, $m=4$, scan $p\in[1,3]$.* The sums $f_1(p)+c(p,4)$ are $1+36=37$, $4+25=29$, $16+9=25$. So $\mathrm{opt}(4)=3$ and $f_2(4)=25$.

2. *Left, $\mathrm{solve}(2,3,1,3)$, $m=2$, scan $p\in[1,1]$.* $f_2(2)=1+1=2$ with $\mathrm{opt}(2)=1$. Then $\mathrm{solve}(3,3,1,3)$ with $m=3$, scan $p\in[1,2]$: $1+9=10$ and $4+4=8$, so $\mathrm{opt}(3)=2$ and $f_2(3)=8$.

3. *Right, $\mathrm{solve}(5,7,3,6)$, $m=6$, scan $p\in[3,5]$.* The sums are $16+64=80$, $49+25=74$, $64+16=80$, so $\mathrm{opt}(6)=4$ and $f_2(6)=74$. Then $\mathrm{solve}(5,5,3,4)$ with $m=5$, scan $p\in[3,4]$: $16+16=32$ and $49+1=50$, so $\mathrm{opt}(5)=3$ and $f_2(5)=32$; and $\mathrm{solve}(7,7,4,6)$ with $m=7$, scan $p\in[4,6]$: $49+81=130$, $64+64=128$, $144+16=160$, so $\mathrm{opt}(7)=5$ and $f_2(7)=128$.

4. The optimal split points $\mathrm{opt}(i)=1,2,3,3,4,5$ for $i=2..7$ are non-decreasing, and $f_2=(2,8,25,32,74,128)$; the answer for two groups is $f_2(7)=128$, the groups $1,1,2,3,1$ and $4,4$. In all $14$ split points were scanned, against $1+2+\dots+6=21$ for the plain recurrence.

:::
