<!-- Added 2026-12-09: examples after CLRS 3e (Section 16.3, the six-letter code of Figure 16.3) in our own words. -->

::: {#exm-prefix-code-six-letters .example name="A six-letter prefix code" level="easy"}

*Problem:* A file has letters $a,b,c,d,e,f$ with frequencies $0.45,\,0.13,\,0.12,\,0.16,\,0.09,\,0.05$. A code gives them the words $0,\ 101,\ 100,\ 111,\ 1101,\ 1100$ in this order. Check that it is a prefix code (@def-prefix-code) that meets the Kraft sum of @thm-kraft-mcmillan, and compare its mean length with $3$ bits per letter and with the entropy.

*Solution:*

1. *Prefix.* The only word starting with $0$ is $a=0$, which is not a prefix of any other word. The words of $b,c,d$ have length $3$ and are not prefixes of each other. The words $1101$ and $1100$ start with $110$, which is none of $101,100,111$. So no word is a prefix of another.

2. *Kraft sum.* The lengths are $1,3,3,3,4,4$, so
$$\sum_a2^{-\ell_a}=\tfrac12+\tfrac18+\tfrac18+\tfrac18+\tfrac1{16}+\tfrac1{16}=\tfrac12+\tfrac38+\tfrac18=1.$$
   The sum equals $1$: the code tree is full, with every internal node having two children.

3. *Mean length.* $\sum_ap_a\ell_a=0.45\cdot1+0.13\cdot3+0.12\cdot3+0.16\cdot3+0.09\cdot4+0.05\cdot4=0.45+0.39+0.36+0.48+0.36+0.20=2.24$ bits per letter. A fixed-length code for six letters needs $\lceil\log_26\rceil=3$ bits, so $100$ letters cost $300$ bits against $224$ bits: a saving of about $25\%$.

4. *Entropy.* $H=-\sum_ap_a\log_2p_a\approx0.45\cdot1.152+0.13\cdot2.943+0.12\cdot3.059+0.16\cdot2.644+0.09\cdot3.474+0.05\cdot4.322\approx2.22$ bits. The prefix code is within $2.24-2.22\approx0.02$ bit of it, as it must be: the mean length of every prefix code is at least $H$, and this one is only slightly above.

5. *Decoding.* Read $1101\,0\,100\,111$ from the left: $110$ is not a word but $1101$ is, giving $e$; then $0$ gives $a$; then $100$ gives $c$; then $111$ gives $d$. The string is $eacd$. No separators are needed, because no word is the start of another.

:::
