::: {.problem #prob-cs255hw-3-q5 origin="external" source="cs255hw-3-q5"}
(Authenticated encryption) Let $(E,D)$ be an encryption system that provides authenticated encryption. Here $E$ does not take a nonce as input and therefore must be a randomized encryption algorithm. Which of the following systems provide authenticated encryption? For those that do, give a short proof. For those that do not, present an attack that either breaks CPA security or ciphertext integrity.

a. $E_1(k,m)=\{c\leftarrow E(k,m),\ \text{output }(c,c)\}$ and $D_1\bigl(k,(c_1,c_2)\bigr)=D(k,c_1)$

b. $E_2(k,m)=\{c\leftarrow E(k,m),\ \text{output }(c,c)\}$ and $D_2\bigl(k,(c_1,c_2)\bigr)=\begin{cases}D(k,c_1)&\text{if }c_1=c_2\\\text{fail}&\text{otherwise}\end{cases}$

c. $E_3(k,m)=\bigl(E(k,m),E(k,m)\bigr)$ and $D_3\bigl(k,(c_1,c_2)\bigr)=\begin{cases}D(k,c_1)&\text{if }D(k,c_1)=D(k,c_2)\\\text{fail}&\text{otherwise}\end{cases}$

To clarify: $E(k,m)$ is randomized so that running it twice on the same input will result in different outputs with high probability.

d. $E_4(k,m)=\bigl(E(k,m),H(m)\bigr)$ and $D_4\bigl(k,(c_1,c_2)\bigr)=\begin{cases}D(k,c_1)&\text{if }H(D(k,c_1))=c_2\\\text{fail}&\text{otherwise}\end{cases}$ where $H$ is a collision resistant hash function.
:::
