::: {.problem #prob-dewolfqc-18-q1 origin="external" source="dewolfqc-18-q1"}
Here we will consider in more detail the information-disturbance tradeoff for measuring a qubit in one of the four BB84 states
(each of which occurs with probability 25%).

(a) Suppose Eve measures the qubit in the orthonormal basis given by $\cos(\theta)|0\rangle+\sin(\theta)|1\rangle$ and  $\sin(\theta)|0\rangle-\cos(\theta)|1\rangle$,
  for some parameter $\theta\in[0,\pi/4]$. The first basis vector corresponds to output 0, the second to output 1.
  For each of the four possible BB84 states, give the probabilities of outcome 0 and outcome 1
(so your answer should consist of 8 numbers, each of which is a function of $\theta$).

(b) What is the average probability that Eve's measurement outcome equals the encoded bit $a_i$, as a function of $\theta$?
(average taken both over the uniform distribution over the four BB84 states, and over the probabilities calculated in part (a))

(c) What is the average absolute value of the angle by which the state is changed conditioned on Eve's outcome being the encoded bit $a_i$?

(d) By what angle does the state change in each of the 8 cases of (a)?
:::

::: {.problem #prob-dewolfqc-18-q8 origin="external" source="dewolfqc-18-q8"}
Suppose Alice sends *two* $n$-bit messages $M_1$ and $M_2$ with the one-time pad scheme, reusing the *same* $n$-bit key $K$.
Show that Eve can now get some information about $M_1,M_2$ from tapping the classical channel.
:::
