<!-- Added 2026-12-09: examples after CLRS 3e (Figure 31.1) in our own words. -->

::: {#exm-eea-recursive-99-78 .example name="Bézout coefficients for 99 and 78 by back-substitution" level="medium"}

*Problem:* Find $d=\gcd(99,78)$ and integers $x,y$ with $d=99x+78y$ by running the Euclidean steps down and then rebuilding the coefficients upward, one level at a time, instead of by the row table of @def-extended-euclidean-algorithm-eea.

*Solution:*

1. Going down, the Euclidean steps are $99=1\cdot78+21$, $78=3\cdot21+15$, $21=1\cdot15+6$, $15=2\cdot6+3$, $6=2\cdot3+0$. The recursion stops at the pair $(3,0)$.

2. At the bottom, $\gcd(3,0)=3=3\cdot1+0\cdot0$. So the bottom level returns $(d,x,y)=(3,1,0)$.

3. A level with inputs $(a,b)$ receives $(d,x',y')$ for $(b,a\bmod b)$, where $d=bx'+(a\bmod b)y'$. Since $a\bmod b=a-\lfloor a/b\rfloor b$, we get $d=ay'+b\bigl(x'-\lfloor a/b\rfloor y'\bigr)$. So the level returns
$$
(d,\ x,\ y)=\bigl(d,\ y',\ x'-\lfloor a/b\rfloor\,y'\bigr).
$$

4. Level $(6,3)$, with $\lfloor6/3\rfloor=2$, receives $(3,1,0)$ and returns $x=0$, $y=1-2\cdot0=1$. Check: $3=6\cdot0+3\cdot1$.

5. Level $(15,6)$, with $\lfloor15/6\rfloor=2$, receives $(3,0,1)$ and returns $x=1$, $y=0-2\cdot1=-2$. Check: $15-12=3$.

6. Level $(21,15)$, with quotient $1$, receives $(3,1,-2)$ and returns $x=-2$, $y=1-1\cdot(-2)=3$. Check: $-42+45=3$.

7. Level $(78,21)$, with quotient $3$, receives $(3,-2,3)$ and returns $x=3$, $y=-2-3\cdot3=-11$. Check: $234-231=3$.

8. Level $(99,78)$, with quotient $1$, receives $(3,3,-11)$ and returns $x=-11$, $y=3-1\cdot(-11)=14$.

9. So $\gcd(99,78)=3=99\cdot(-11)+78\cdot14$. Check: $-1089+1092=3$.

10. The coefficients are not unique (@thm-bezout and the remark after it): adding $\frac{78}3=26$ to $x$ and subtracting $\frac{99}3=33$ from $y$ gives $x=15$, $y=-19$, and indeed $99\cdot15-78\cdot19=1485-1482=3$.

:::
