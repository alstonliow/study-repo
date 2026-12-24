<!-- Added 2026-12-09: examples after CLRS 3e (Section 35.5, the trimming example) in our own words. -->

::: {#exm-subset-sum-trimming .example name="Trimming the list of sums" level="medium"}

*Problem:* The dynamic program of @exm-subset-sum is exact but takes time proportional to the target $T$ (@def-pseudopolynomial). Take $S=(104,102,201,101)$ and target $308$. Instead of a table, keep for each prefix of $S$ a sorted *list* of reachable sums, and after each item *trim* it: scan the list in increasing order and drop a value if it is at most $(1+\delta)$ times the last value kept. Use $\delta=0.05$ and also drop sums above $308$. What does the final list give, and how close is it to the optimum?

*Solution:*

1. Start with $L_0=\langle0\rangle$. Each step merges the list $L$ with the shifted list $L+x_i$, trims, and discards sums above $308$.

2. Item $104$: the merge is $\langle0,104\rangle$. Trimming keeps $0$ (first), and $104>0\cdot1.05$ is kept. So $L_1=\langle0,104\rangle$.

3. Item $102$: the merge is $\langle0,102,104,206\rangle$. Trim: keep $0$. Keep $102$ since $102>0$. Now $104\le102\cdot1.05=107.1$, so $104$ is dropped, as $102$ represents it within $5\%$. Keep $206>107.1$. So $L_2=\langle0,102,206\rangle$.

4. Item $201$: the merge is $\langle0,102,201,206,303,407\rangle$. Trim: keep $0,102,201$. Now $206\le201\cdot1.05=211.05$, so $206$ is dropped. Keep $303$ and $407$. Discarding sums above $308$ removes $407$, so $L_3=\langle0,102,201,303\rangle$.

5. Item $101$: the merge is $\langle0,101,102,201,203,302,303,404\rangle$. Trim: keep $0$ and $101$. Then $102\le101\cdot1.05=106.05$, dropped. Keep $201$. Then $203\le201\cdot1.05=211.05$, dropped. Keep $302$. Then $303\le302\cdot1.05=317.1$, dropped. Keep $404$. Discarding $404>308$ gives $L_4=\langle0,101,201,302\rangle$.

6. The answer is the largest value in $L_4$, namely $302$. It is a genuine subset sum: $302=101+201$.

7. The true optimum is $307=104+102+101$, which trimming lost at step 4: $L_2$ still contains $206=104+102$, but then $206$ is dropped in favour of $201$, and $206+101$ is never formed. The ratio is $307/302\approx1.017$, so the result is within about $2\%$ of the optimum, much closer than the guaranteed $40\%$ of the parameter $\varepsilon=0.40$ used for $\delta=\varepsilon/(2n)=0.05$.

8. The lists never held more than $8$ values before trimming and $5$ after, while the exact table of @exm-subset-sum would have $5\cdot309$ cells. Trimming leaves only values that differ by a factor above $1+\delta$, so a list holds $O(\log T/\delta)$ values, independent of $T$.

:::
