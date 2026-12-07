::: {.problem #prob-cs255hw-2-q7 origin="external" source="cs255hw-2-q7"}
(Why double-AES128 is a bad idea) Let $\mathcal E:=(E,D)$ be a cipher defined over $(\mathcal K,\mathcal M,\mathcal C)$ where $\mathcal C\subseteq\mathcal M$. One can define a cipher with double the key length, called $2\mathcal E$, defined over $(\mathcal K^2,\mathcal M,\mathcal C)$ as follows:
$$2E\bigl((k_1,k_2),m\bigr):=E\bigl(k_1,E(k_2,m)\bigr).$$
That is, we apply the encryption algorithm $E$ twice with independent keys $k_1$ and $k_2$.

a. Write out the decryption algorithm: $2D\bigl((k_1,k_2),c\bigr):=\dots$

Recall that the AES block cipher can take either 128, 192, or 256 bit keys, denoted AES128, AES192, and AES256, respectively. You are probably wondering why is there a need for AES256. We can simply define AES256 to be 2AES128, namely define
$$\mathrm{BadAES256}\bigl((k_1,k_2),m\bigr):=2\mathrm{AES128}\bigl((k_1,k_2),m\bigr)=\mathrm{AES128}\bigl(k_1,\mathrm{AES128}(k_2,m)\bigr).$$
The key for this BadAES256 is $(k_1,k_2)$ which is 256 bits, as required. So why is AES256 a separate algorithm? Why can't we simply use 2AES128?

b. Your goal is to show that the $2\mathcal E$ cipher is no more secure than the underlying $\mathcal E$ cipher. This means that 2AES128 is no more secure than AES128, which is not what we want for AES256. For a multi-block message $M=(m_1,m_2,\dots,m_n)$ write $E(k,M):=\bigl(E(k,m_1),\dots,E(k,m_n)\bigr)$. You are given a pair $(M,C)$ where $C=2E\bigl((k_1,k_2),M\bigr)$. You may assume that there is a unique $(k_1,k_2)\in\mathcal K^2$ that satisfies $C=2E\bigl((k_1,k_2),M\bigr)$. Your goal is to find this $(k_1,k_2)$. Given $(M,C)$ as input, an exhaustive search algorithm over all possible $(k_1,k_2)$ will take time $O(|\mathcal K|^2)$. Your goal is to design an algorithm that finds $(k_1,k_2)$ in time $O(|\mathcal K|)$. This is the time to break $E$ by exhaustive search which means that $2E$ is no more secure than $E$.

Hint: First, observe that if $C=2E\bigl((k_1,k_2),M\bigr)$ then
$$E(k_2,M)=D(k_1,C).\tag{1}$$
Try building a table $T$ of pairs $\bigl(k,E(k,M)\bigr)$ for all $k\in\mathcal K$. Constructing this table takes $|\mathcal K|$ evaluations of $E(k,M)$, and the table will contain all possible values of the left-hand side of (1). Now that $T$ is built, show that you can find $(k_1,k_2)$ in time $O(|\mathcal K|)$. To do so, use the right-hand side of (1). You can assume that testing if $T$ contains a pair $(*,c)$ can be done in constant time using an appropriate data structure for $T$.
:::
