<!-- Added 2026-12-09: examples after CLRS 3e (Section 30.2 and Figure 30.2) in our own words. -->

::: {#exm-eighth-roots-of-unity .example name="The eighth roots of unity" level="easy"}

*Problem:* List $\omega_8^0,\dots,\omega_8^7$ (@def-roots-of-unity) and check that squaring maps them onto the fourth roots of unity, each reached twice. Then use @thm-fft to compute the DFT of $A(x)=x$ with $n=8$.

*Solution:*

1. $\omega_8=e^{2\pi i/8}=\cos\frac\pi4+i\sin\frac\pi4=\frac{1+i}{\sqrt2}$. The eight roots are equally spaced on the unit circle, at angles $0,\frac\pi4,\frac\pi2,\dots$:
$$
1,\ \tfrac{1+i}{\sqrt2},\ i,\ \tfrac{-1+i}{\sqrt2},\ -1,\ \tfrac{-1-i}{\sqrt2},\ -i,\ \tfrac{1-i}{\sqrt2}.
$$

2. Square the first root: $\omega_8^2=\frac{(1+i)^2}{2}=\frac{2i}{2}=i=\omega_4$.

3. So $(\omega_8^k)^2=\omega_4^k$. For $k=0,1,2,3$ the squares are $1,i,-1,-i$. For $k=4,\dots,7$ they are the same four numbers again, since $\omega_8^{k+4}=-\omega_8^k$ and $(-z)^2=z^2$. This is the halving property of @def-roots-of-unity: the $8$ points collapse to $4$.

4. Now take $A(x)=x$, that is $a=(0,1,0,0,0,0,0,0)$. Then $A_{\rm even}=0$ and $A_{\rm odd}=1$ (the constant polynomial), whose DFT of size $4$ is $(1,1,1,1)$.

5. By @thm-fft, for $k=0,1,2,3$:
$$
y_k=0+\omega_8^k\cdot1=\omega_8^k,\qquad y_{k+4}=0-\omega_8^k\cdot1=-\omega_8^k=\omega_8^{k+4}.
$$

6. So the DFT of $x$ is the list of the eight roots of unity from step 1, as it must be, since $A(\omega_8^k)=\omega_8^k$. The combine step needed only $4$ complex multiplications, one product $\omega_8^k\cdot1$ for each $k$ in step 5, not $8\cdot7$ as direct evaluation of a general polynomial would.

:::

::: {#exm-dft-size-four .example name="A DFT of size 4 by the even/odd split" level="medium"}

*Problem:* Compute the DFT (@def-dft) of $A(x)=6x^3+7x^2-10x+9$ with $n=4$, using @thm-fft, and check the result by direct evaluation.

*Solution:*

1. The coefficients are $(a_0,a_1,a_2,a_3)=(9,-10,7,6)$. The even part is $A_{\rm even}(y)=9+7y$, from $a_0,a_2$. The odd part is $A_{\rm odd}(y)=-10+6y$, from $a_1,a_3$. So $A(x)=A_{\rm even}(x^2)+x\,A_{\rm odd}(x^2)$.

2. The size-$2$ DFT uses $\omega_2^0=1$ and $\omega_2^1=-1$. For the even part: $E_0=9+7=16$ and $E_1=9-7=2$. For the odd part: $O_0=-10+6=-4$ and $O_1=-10-6=-16$.

3. The size-$4$ roots are $\omega_4^0=1$ and $\omega_4^1=i$. For $k=0$:
$$
y_0=E_0+\omega_4^0O_0=16-4=12,\qquad y_2=E_0-\omega_4^0O_0=16+4=20.
$$

4. For $k=1$:
$$
y_1=E_1+\omega_4^1O_1=2+i(-16)=2-16i,\qquad y_3=E_1-\omega_4^1O_1=2+16i.
$$

5. In order of $k$ the DFT is $y=(12,\ 2-16i,\ 20,\ 2+16i)$.

6. Check by evaluating at the points. $A(1)=6+7-10+9=12$. $A(i)=6i^3+7i^2-10i+9=-6i-7-10i+9=2-16i$. $A(-1)=-6+7+10+9=20$. $A(-i)=6i-7+10i+9=2+16i$. All four agree.

7. Inverting uses @prp-inverse-dft: apply the same procedure with $\omega_4^{-1}=-i$ to $y$ and divide by $4$; for instance the constant coefficient is $\frac14(12+(2-16i)+20+(2+16i))=\frac{36}{4}=9=a_0$.

:::
