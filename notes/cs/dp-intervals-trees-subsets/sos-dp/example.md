<!-- Added 2026-12-22 for the animation of the rounds: the counting recipe of @exm-sos-1 on a concrete array, in our own words; checked against the definition of the transform. -->

::: {#exm-sos-2 .example name="Counting submasks of every mask for three bits" level="easy"}

*Problem:* For the array $1,2,3,5,5,7$ of three-bit numbers find, for every mask $S$ in $0..7$, the number of array elements that are submasks of $S$ (@exm-sos-1), and recover the counts from the result.

*Solution:* The counts are $a=(a_0,\dots,a_7)=(0,1,1,1,0,2,0,1)$, since $5$ occurs twice.

1. *Bit $0$.* Each odd mask adds the mask below it: $a_1=1+0$, $a_3=1+1$, $a_5=2+0$, $a_7=1+0$. The values are $(0,1,1,2,0,2,0,1)$.

2. *Bit $1$.* Each mask with bit $1$ adds the mask without it: $g_2=1+0$, $g_3=2+1$, $g_6=0+0$, $g_7=1+2$. The values are $(0,1,1,3,0,2,0,3)$.

3. *Bit $2$.* Each mask $4,5,6,7$ adds the mask $S-4$ below it: $g_4=0+0$, $g_5=2+1$, $g_6=0+1$, $g_7=3+3$. The values are $(0,1,1,3,0,3,1,6)=\hat a$.

4. *Check.* $\hat a_7=6$ is all six elements, all submasks of $7$; $\hat a_6=1$ counts only the element $2$; $\hat a_5=3$ counts $1,5,5$.

5. *Möbius.* The rounds for bits $0,1,2$ with subtraction give $(0,1,1,2,0,3,1,5)$, then $(0,1,1,1,0,3,1,2)$, then $(0,1,1,1,0,2,0,1)=a$ again.

:::
