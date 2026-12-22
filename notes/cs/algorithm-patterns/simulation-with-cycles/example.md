<!-- Added 2026-12-22 for the animation of the algorithm: a concrete run on nine states, in our own words; checked against stepping $K$ times. -->

::: {#exm-sim-cycle-2 .example name="A million steps on nine states" level="easy"}

*Problem:* The next-state map on the states $0,\dots,8$ is $f=(3,5,8,7,7,2,0,1,4)$, that is $f(0)=3$, $f(1)=5$, and so on. Starting from $s_0=0$, find $s_K$ for $K=10^6$ by @prp-sim-cycle.

*Solution:* The first-seen times come from walking until a state repeats.

1. *Walking.* The states are $0,3,7,1,5,2,8,4$ at the times $t=0,\dots,7$, so $seen[0]=0$, $seen[3]=1$, $seen[7]=2$, $seen[1]=3$, $seen[5]=4$, $seen[2]=5$, $seen[8]=6$, $seen[4]=7$.

2. *The repeat.* At $t=8$ the state is $f(4)=7$, which was seen at time $2$. Hence $\mu=seen[7]=2$ and $\lambda=8-2=6$, and the cycle is $7,1,5,2,8,4$ (the state $6$ is never reached).

3. *The remainder.* Since $K\ge\mu$, we need $r=\mu+((K-\mu)\bmod\lambda)=2+(999998\bmod6)=2+2=4$.

4. *The answer.* Walking four steps from $0$ gives $0,3,7,1,5$, so $s_{10^6}=5$.

:::
