::: {.problem #prob-cs255hw-3-q1 origin="external" source="cs255hw-3-q1"}
(One-time MAC) Recall that the one-time pad (OTP) is a semantically secure cipher that is unconditionally secure (that is, we can prove it secure without making any assumptions). In this question we build a one-time MAC that is unconditionally secure. A one-time MAC is a MAC that is secure against an adversary that makes at most a single chosen message query. The adversary chooses a message $m\in\mathcal M$; issues a chosen message query for $m$ and gets back a tag $t$ for $m$; and then wins the MAC game if it can output a valid message-tag pair $(m^*,t^*)$ where $(m^*,t^*)\ne(m,t)$. The MAC is one-time unconditionally secure if no adversary can win this game with probability better than $1/|\mathcal T|$.

Let $p$ be a prime and let $\mathcal M:=\mathbb Z_p$, $\mathcal K:=(\mathbb Z_p)^2$, $\mathcal T:=\mathbb Z_p$. Consider the following MAC $(S,V)$ defined over $(\mathcal M,\mathcal K,\mathcal T)$:
$$S\bigl((k_1,k_2),m\bigr):=k_1m+k_2\quad\text{and}\quad V\bigl((k_1,k_2),m,t\bigr):=\text{accept if }t=k_1m+k_2.$$
Here additions and multiplications are defined in $\mathbb Z_p$. It is not difficult to show that $(S,V)$ is an unconditionally secure one-time MAC (while it is not part of the homework problem, you can try to prove this for yourself). Your goal for this problem is to show that $(S,V)$ is not two-time secure. That is, describe an adversary that can forge the MAC on some third message after issuing two chosen message queries.
:::

::: {.problem #prob-cs255hw-3-q2 origin="external" source="cs255hw-3-q2"}
(Multicast MACs) Suppose user $A$ wants to broadcast a message to $n$ recipients $B_1,\dots,B_n$. Privacy is not important but integrity is: each of $B_1,\dots,B_n$ should be assured that the message it received was sent by $A$. User $A$ decides to use a MAC.

a. Suppose user $A$ and $B_1,\dots,B_n$ all share a secret key $k$. User $A$ computes the tag for every message she sends using $k$. Every user $B_i$ verifies the tag using $k$. Using at most two sentences explain why this scheme is insecure, namely, show that user $B_1$ is not assured that the messages it received are from $A$.

b. Suppose user $A$ has a set $S=\{k_1,\dots,k_\ell\}$ of $\ell$ secret keys. Each user $B_i$ has some subset $S_i\subseteq S$ of the keys. When $A$ transmits a message she appends $\ell$ tags to it by MACing the message with each of her $\ell$ keys. When user $B_i$ receives a message it accepts the message as valid only if all tags corresponding to keys in $S_i$ are valid. Let us assume that the users $B_1,\dots,B_n$ do not collude with each other. What property should the sets $S_1,\dots,S_n$ satisfy so that the attack from part (a) does not apply?

c. Show that when $n=10$ (i.e. ten recipients) it suffices to take $\ell=5$ in part (b). Describe the sets $S_1,\dots,S_{10}\subseteq\{k_1,\dots,k_5\}$ you would use.

d. Show that the scheme from part (c) is insecure if two users are allowed to collude.
:::
