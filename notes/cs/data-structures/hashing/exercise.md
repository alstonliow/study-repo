::: {.problem #prob-mit6006s20-3-q1 origin="external" source="mit6006s20-3-q1"}
**Hash Practice**

(a) Insert integer keys `A = [47, 61, 36, 52, 56, 33, 92]` in order into a hash table of size $7$ using the hash function $h(k)=(10k+4)\bmod7$. Each slot of the hash table stores a linked list of the keys hashing to that slot, with later insertions being appended to the end of the list. Draw a picture of the hash table after all keys have been inserted.

(b) Suppose the hash function were instead $h(k)=((10k+4)\bmod c)\bmod7$ for some positive integer $c$. Find the smallest value of $c$ such that no collisions occur when inserting the keys from `A`.
:::

::: {.problem #prob-mit6006s20-3-q2 origin="external" source="mit6006s20-3-q2"}
**Dorm Hashing**

MIT wants to assign $2n$ new students to $n$ rooms, numbered $0$ to $n-1$, in Pseudorandom Hall. Each MIT student will have an ID: a postive integer less than $u$, with $u\gg2n$. No two students can have the same ID, but new students are allowed to choose their own IDs after the start of term.

MIT wants to find students quickly given their IDs, so will assign students to rooms by hashing their IDs to a room number. So as not to appear biased, MIT will publish a family $\mathcal H$ of hash functions online before the start of term (before new students choose their IDs), and then after students choose IDs, MIT will choose a rooming hash function uniformly at random from $\mathcal H$.

New MIT freshmen Rony Stark and Tiri Williams want to be roommates. For each hash family below, show that either:

- Rony and Tiri can choose IDs $k_1$ and $k_2$ so as to guarantee that they'll be roommates, or
- prove that no such choice is possible and compute the highest probability they could possibly achieve of being roommates.

(a) $\mathcal H=\{h_{ab}(k)=(ak+b)\bmod n\mid a,b\in\{0,\dots,n-1\}\text{ and }a\ne0\}$

(b) $\mathcal H=\left\{h_a(k)=\left(\left\lfloor\frac{kn}u\right\rfloor+a\right)\bmod n\;\middle|\;a\in\{0,\dots,u-1\}\right\}$

(c) $\mathcal H=\{h_{ab}(k)=((ak+b)\bmod p)\bmod n\mid a,b\in\{0,\dots,p-1\}\text{ and }a\ne0\}$ for fixed prime $p>u$ (this is the universal hash family from Lecture 4)
:::

::: {.problem #prob-mit6006s20-3-q5 origin="external" source="mit6006s20-3-q5"}
**Anagram Archaeology**

String $A$ is an anagram of another string $B$ if $A$ is a permutation of the letters in $B$; for example, (`indicatory`, `dictionary`) and (`brush`, `shrub`) are pairs of words that are anagrams of each other. In this problem, all strings will be ASCII strings containing only the lowercase English letters `a` to `z`.

Given two strings $A$ and $B$, the anagram substring count of $B$ in $A$ is the number of contiguous substrings of $A$ that are anagrams of $B$. For example, if `A = 'esleastealaslatet'` and `B = 'tesla'`, then, of the 13 contiguous substrings in $A$ of length $|B|=5$, exactly 3 of them are anagrams of $B$, namely (`'least'`, `'steal'`, `'slate'`), so the anagram substring count of $B$ in $A$ is 3.

(a) Given string $A$ and a positive integer $k$, describe a data structure that can be built in $O(|A|)$ time, which will then support a single operation: given a different string $B$ with $|B|=k$, return the anagram substring count of $B$ in $A$ in $O(k)$ time.

(b) Given string $T$ and an array of $n$ length-$k$ strings $S=(S_0,\dots,S_{n-1})$ satisfying $0<k<|T|$, describe an $O(|T|+nk)$-time algorithm to return an array $A=(a_0,\dots,a_{n-1})$ for which $a_i$ is the anagram substring count of $S_i$ in $T$ for all $i\in\{0,\dots,n-1\}$.

(c) Write a Python function `count_anagram_substrings(T, S)` that implements your algorithm from part (b). Note the built-in Python function `ord(c)` returns the ASCII integer corresponding to ASCII character `c` in $O(1)$ time. You can download a code template containing some test cases from the website.

```python
def count_anagram_substrings(T, S):
    '''
    Input:  T | String
            S | Tuple of strings S_i of equal length k < |T|
    Output: A | Tuple of integers a_i:
              | the anagram substring count of S_i in T
    '''
    A = []
    ##################
    # YOUR CODE HERE #
    ##################
    return tuple(A)
```
:::

::: {.problem #prob-clrs3e-11-q1 origin="external" source="clrs3e-11-q1"}
**Longest-probe bound for hashing**

Suppose that we use an open-addressed hash table of size $m$ to store $n\le m/2$ items.

**a.** Assuming uniform hashing, show that for $i=1,2,\dots,n$, the probability is at most $2^{-k}$ that the $i$th insertion requires strictly more than $k$ probes.

**b.** Show that for $i=1,2,\dots,n$, the probability is $O(1/n^2)$ that the $i$th insertion requires more than $2\lg n$ probes.

Let the random variable $X_i$ denote the number of probes required by the $i$th insertion. You have shown in part (b) that $\Pr\{X_i>2\lg n\}=O(1/n^2)$. Let the random variable $X=\max_{1\le i\le n}X_i$ denote the maximum number of probes required by any of the $n$ insertions.

**c.** Show that $\Pr\{X>2\lg n\}=O(1/n)$.

**d.** Show that the expected length $\mathrm E[X]$ of the longest probe sequence is $O(\lg n)$.
:::

::: {.problem #prob-clrs3e-11-q2 origin="external" source="clrs3e-11-q2"}
**Slot-size bound for chaining**

Suppose that we have a hash table with $n$ slots, with collisions resolved by chaining, and suppose that $n$ keys are inserted into the table. Each key is equally likely to be hashed to each slot. Let $M$ be the maximum number of keys in any slot after all the keys have been inserted. Your mission is to prove an $O(\lg n/\lg\lg n)$ upper bound on $\mathrm E[M]$, the expected value of $M$.

**a.** Argue that the probability $Q_k$ that exactly $k$ keys hash to a particular slot is given by
$$Q_k=\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}\binom nk.$$

**b.** Let $P_k$ be the probability that $M=k$, that is, the probability that the slot containing the most keys contains $k$ keys. Show that $P_k\le nQ_k$.

**c.** Use Stirling's approximation, equation (3.18), to show that $Q_k<e^k/k^k$.

**d.** Show that there exists a constant $c>1$ such that $Q_{k_0}<1/n^3$ for $k_0=c\lg n/\lg\lg n$. Conclude that $P_k<1/n^2$ for $k\ge k_0=c\lg n/\lg\lg n$.

**e.** Argue that
$$\mathrm E[M]\le\Pr\left\{M>\frac{c\lg n}{\lg\lg n}\right\}\cdot n+\Pr\left\{M\le\frac{c\lg n}{\lg\lg n}\right\}\cdot\frac{c\lg n}{\lg\lg n}\,.$$
Conclude that $\mathrm E[M]=O(\lg n/\lg\lg n)$.
:::

::: {.problem #prob-clrs3e-11-q3 origin="external" source="clrs3e-11-q3"}
**Quadratic probing**

Suppose that we are given a key $k$ to search for in a hash table with positions $0,1,\dots,m-1$, and suppose that we have a hash function $h$ mapping the key space into the set $\{0,1,\dots,m-1\}$. The search scheme is as follows:

1. Compute the value $j=h(k)$, and set $i=0$.
2. Probe in position $j$ for the desired key $k$. If you find it, or if this position is empty, terminate the search.
3. Set $i=i+1$. If $i$ now equals $m$, the table is full, so terminate the search. Otherwise, set $j=(i+j)\bmod m$, and return to step 2.

Assume that $m$ is a power of $2$.

**a.** Show that this scheme is an instance of the general "quadratic probing" scheme by exhibiting the appropriate constants $c_1$ and $c_2$ for equation (11.5).

**b.** Prove that this algorithm examines every table position in the worst case.
:::

::: {.problem #prob-clrs3e-11-q4 origin="external" source="clrs3e-11-q4"}
**Hashing and authentication**

Let $\mathcal H$ be a class of hash functions in which each hash function $h\in\mathcal H$ maps the universe $U$ of keys to $\{0,1,\dots,m-1\}$. We say that $\mathcal H$ is *$k$-universal* if, for every fixed sequence of $k$ distinct keys $\langle x^{(1)},x^{(2)},\dots,x^{(k)}\rangle$ and for any $h$ chosen at random from $\mathcal H$, the sequence $\langle h(x^{(1)}),h(x^{(2)}),\dots,h(x^{(k)})\rangle$ is equally likely to be any of the $m^k$ sequences of length $k$ with elements drawn from $\{0,1,\dots,m-1\}$.

**a.** Show that if the family $\mathcal H$ of hash functions is $2$-universal, then it is universal.

**b.** Suppose that the universe $U$ is the set of $n$-tuples of values drawn from $\mathbb Z_p=\{0,1,\dots,p-1\}$, where $p$ is prime. Consider an element $x=\langle x_0,x_1,\dots,x_{n-1}\rangle\in U$. For any $n$-tuple $a=\langle a_0,a_1,\dots,a_{n-1}\rangle\in U$, define the hash function $h_a$ by
$$h_a(x)=\left(\sum_{j=0}^{n-1}a_jx_j\right)\bmod p\,.$$
Let $\mathcal H=\{h_a\}$. Show that $\mathcal H$ is universal, but not $2$-universal. (*Hint:* Find a key for which all hash functions in $\mathcal H$ produce the same value.)

**c.** Suppose that we modify $\mathcal H$ slightly from part (b): for any $a\in U$ and for any $b\in\mathbb Z_p$, define
$$h'_{ab}(x)=\left(\sum_{j=0}^{n-1}a_jx_j+b\right)\bmod p$$
and $\mathcal H'=\{h'_{ab}\}$. Argue that $\mathcal H'$ is $2$-universal. (*Hint:* Consider fixed $n$-tuples $x\in U$ and $y\in U$, with $x_i\ne y_i$ for some $i$. What happens to $h'_{ab}(x)$ and $h'_{ab}(y)$ as $a_i$ and $b$ range over $\mathbb Z_p$?)

**d.** Suppose that Alice and Bob secretly agree on a hash function $h$ from a $2$-universal family $\mathcal H$ of hash functions. Each $h\in\mathcal H$ maps from a universe of keys $U$ to $\mathbb Z_p$, where $p$ is prime. Later, Alice sends a message $m$ to Bob over the Internet, where $m\in U$. She authenticates this message to Bob by also sending an authentication tag $t=h(m)$, and Bob checks that the pair $(m,t)$ he receives indeed satisfies $t=h(m)$. Suppose that an adversary intercepts $(m,t)$ en route and tries to fool Bob by replacing the pair $(m,t)$ with a different pair $(m',t')$. Argue that the probability that the adversary succeeds in fooling Bob into accepting $(m',t')$ is at most $1/p$, no matter how much computing power the adversary has, and even if the adversary knows the family $\mathcal H$ of hash functions used.
:::

::: {.problem #prob-clrs3e-11-3-q5 origin="external" source="clrs3e-11.3-q5"}
Define a family $\mathcal H$ of hash functions from a finite set $U$ to a finite set $B$ to be *$\epsilon$-universal* if for all pairs of distinct elements $k$ and $l$ in $U$,
$$\Pr\{h(k)=h(l)\}\le\epsilon\,,$$
where the probability is over the choice of the hash function $h$ drawn at random from the family $\mathcal H$. Show that an $\epsilon$-universal family of hash functions must have
$$\epsilon\ge\frac1{|B|}-\frac1{|U|}\,.$$
:::
