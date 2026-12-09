<!-- Added 2026-12-09: examples after CLRS 3e (Figure 31.4, powering 7 modulo 561) in our own words. -->

::: {#exm-modexp-7-560-561 .example name="Powering 7 modulo 561 bit by bit" level="medium"}

*Problem:* Compute $7^{560}\bmod561$ by repeated squaring (@def-binary-square-and-multiply-exponentiation), reading the bits of the exponent from the top. Count the multiplications and compare with @prp-fastexpcost.

*Solution:*

1. $560=1000110000_2=2^9+2^5+2^4$. So the exponent has $10$ bits.

2. Read the bits from the most significant one. Keep the exponent $c$ read so far and $d=7^c\bmod561$. Each new bit doubles the exponent (square $d$) and, if the bit is $1$, adds one (multiply $d$ by $7$). Start with $c=0$, $d=1$.

3. Bit $1$: $c=1$, $d=7$.

4. Bit $0$: $c=2$, $d=7^2=49$. Bit $0$: $c=4$, $d=49^2=2401=4\cdot561+157$, so $d=157$.

5. Bit $0$: $c=8$, $d=157^2=24649=43\cdot561+526$, so $d=526$.

6. Bit $1$: $c=17$. First square: $526^2=276676=493\cdot561+103$, so $103$. Then multiply by $7$: $103\cdot7=721=561+160$, so $d=160$.

7. Bit $1$: $c=35$. Square: $160^2=25600=45\cdot561+355$. Multiply by $7$: $355\cdot7=2485=4\cdot561+241$, so $d=241$. So $7^{35}\equiv241$.

8. Bit $0$: $c=70$, $d=241^2=58081=103\cdot561+298$, so $d=298$.

9. Bit $0$: $c=140$, $d=298^2=88804=158\cdot561+166$, so $d=166$.

10. Bit $0$: $c=280$, $d=166^2=27556=49\cdot561+67$, so $d=67$. So $7^{280}\equiv67$.

11. Bit $0$: $c=560$, $d=67^2=4489=8\cdot561+1$, so $d=1$.

12. Hence $7^{560}\equiv1\pmod{561}$. After the leading bit the loop did $9$ squarings and $2$ multiplications by $7$, $11$ in all, within the bound $2\lfloor\log_2560\rfloor=18$ of @prp-fastexpcost.

13. The result looks like Fermat's Little Theorem (@cor-flt), yet $561=3\cdot11\cdot17$ is composite. It is a Carmichael number: $a^{560}\equiv1$ for every $a$ coprime to it. The last squaring also shows $67^2\equiv1\pmod{561}$ with $67\not\equiv\pm1$, a nontrivial square root of $1$, which cannot exist modulo a prime. That is the evidence a Miller–Rabin test uses to detect that $561$ is composite.

:::
