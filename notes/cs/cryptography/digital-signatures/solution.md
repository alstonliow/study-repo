<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-4-q2" status="draft"}
1. The adversary asks for the signatures $\sigma_1=H(m_1)^{1/e}$ and $\sigma_2=H(m_2)^{1/e}$.
2. It outputs the pair $(m_3,\sigma_1\sigma_2)$.
3. This verifies: $(\sigma_1\sigma_2)^e=H(m_1)H(m_2)=H(m_3)$ in $\mathbb Z_N$.
4. $m_3$ was never queried, so it is a valid existential forgery after two chosen message queries.
:::
