<!-- Added 2026-12-09: examples after Sipser 3e, chapter 10.2 (probabilistic algorithms), own examples; amplification and a numeric product check. -->

::: {#exm-majority-three-runs .example name="Three runs shrink the error" level="easy"}

*Problem:* A PTM decides $A$ with error probability $\tfrac14$. Run it three times independently and output the majority answer. What is the error probability of the new machine (@lem-amplification)?

*Solution:*

1. On a fixed input each run is wrong independently with probability $\tfrac14$ and right with probability $\tfrac34$.

2. The majority is wrong iff at least two of the three runs are wrong. Exactly two wrong has probability $\binom32\left(\tfrac14\right)^2\tfrac34=\tfrac{9}{64}$, and all three wrong has probability $\tfrac1{64}$.

3. The majority therefore errs with probability $\tfrac{9}{64}+\tfrac1{64}=\tfrac{10}{64}=\tfrac5{32}\approx0.156$, down from $0.25$.

4. With five runs the majority is wrong iff at least $3$ runs are wrong: $\binom53\tfrac{3^2}{4^5}+\binom54\tfrac{3}{4^5}+\tfrac1{4^5}=\tfrac{90+15+1}{1024}=\tfrac{106}{1024}\approx0.104$. The error keeps falling, and the Chernoff bound in the proof of the lemma shows the decay is exponential in the number of runs.

:::

::: {#exm-product-check-numeric .example name="Checking a matrix product with a random vector" level="medium"}

*Problem:* Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}0&1\\1&1\end{pmatrix}$ and the claimed product $C=\begin{pmatrix}2&3\\4&8\end{pmatrix}$. Test $AB=C$ by comparing $A(Br)$ with $Cr$ for $r\in\{0,1\}^2$. Which $r$ expose the error (@exm-polynomial-identity)?

*Solution:*

1. The true product is $AB=\begin{pmatrix}2&3\\4&7\end{pmatrix}$, so $C\ne AB$ and the difference is $D=C-AB=\begin{pmatrix}0&0\\0&1\end{pmatrix}$.

2. The two sides differ on $r$ iff $Dr\ne0$, that is iff $r_2=1$.

3. For $r=(1,0)$: $Br=(0,1)$, $A(Br)=(2,4)$, and $Cr=(2,4)$. The test passes, and the wrong $C$ is not caught.

4. For $r=(1,1)$: $Br=(1,2)$, $A(Br)=(5,11)$, while $Cr=(5,12)$. The vectors differ, so the test rejects.

5. Of the four vectors $r$, exactly two ($r_2=1$) expose the error: error probability $\tfrac12$ for this $C$, which matches the bound in the example. Repeating with $k$ independent vectors leaves error $2^{-k}$, and each trial costs only $O(n^2)$ operations.

:::
