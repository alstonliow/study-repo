<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-3-q5" status="draft"}
a. Not AE (ciphertext integrity fails). Ask for the encryption $(c,c)$ of any message. Output $(c,c')$ with $c'\ne c$ arbitrary. It is a new ciphertext, and $D_1$ ignores the second component, so it decrypts to a valid message instead of failing.

b. Provides AE.
1. CPA security: the ciphertext $(c,c)$ is a function of $c=E(k,m)$, so a CPA adversary against $E_2$ gives one against $E$ by duplicating each ciphertext.
2. Ciphertext integrity: suppose the adversary outputs a new $(c_1,c_2)$ with $D_2\ne\text{fail}$. Then $c_1=c_2=:c$ and $D(k,c)\ne\bot$. The pair $(c,c)$ is new, so $c$ is a ciphertext the encryption oracle of $E$ never returned. So $c$ is a forgery against the ciphertext integrity of $E$.

c. Not AE (ciphertext integrity fails). Ask for the encryption $(c_1,c_2)$ of some message $m$, and output $(c_1,c_1)$. This is a new ciphertext (since $c_2\ne c_1$ with high probability), and $D_3$ accepts it because $D(k,c_1)=D(k,c_1)$.

d. Not AE (not even CPA secure). The second component $H(m)$ is deterministic and public. A CPA adversary submits $m_0\ne m_1$, receives $(c_1,c_2)$, and outputs $0$ iff $c_2=H(m_0)$. It wins with advantage $1$.
:::
