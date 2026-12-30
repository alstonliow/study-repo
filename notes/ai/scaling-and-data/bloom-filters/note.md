---
title: "Hashing for Deduplication and Bloom Filters"
sources: [cs336-14]
requires: [ai/scaling-and-data/data-filtering]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 14 (deduplication: exact matching by hashing, Bloom filters and their false-positive rate), in our own wording; the false-positive formula, the choice of k and the numbers are derived here. -->

How can a program remember which lines it has already seen, using only a few bits per line? The need comes from training data: duplicate text wastes training compute and encourages memorisation (a concern for copyright and privacy). A web crawl has both exact duplicates and *near* duplicates (the same text with minor formatting or template differences; one product description appears tens of thousands of times in one cleaned crawl). Comparing every item with every other takes quadratic time, far too slow for a corpus; hashing gets it down to linear time.

The design has three choices: what an item is (a sentence, a paragraph, a document), how to decide a match (exact, or by a fraction of shared parts) and what to do (drop all, or all but one). The simplest rule hashes each item to a short value with a fast non-cryptographic hash (MurmurHash rather than SHA-256, which is collision-resistant but slow), groups by hash and keeps one item per group. It is exact, cheap and easy to distribute (a map-reduce), but misses near duplicates; removing a paragraph or a span from the middle of a document can also make the rest incoherent.

::: {#def-bloom-filter .definition name="Bloom filter"}

A *Bloom filter* stores a set $S$ of $n$ items approximately in an array of $m$ bits, all $0$ at first, using $k$ independent hash functions $h_1,\dots,h_k$ into $\{0,\dots,m-1\}$. *Insert* $x$ by setting the bits $h_1(x),\dots,h_k(x)$ to $1$. *Query* $x$: answer "yes" if all $k$ bits are $1$, otherwise "no". It supports insertion but not deletion. In a program, the $k$ functions are one hash function run with $k$ different seeds.

:::

A "no" is always right (an inserted item has all its bits set). A "yes" may be a false positive, because other items may have set all the bits of $x$. A run that shows both is @exm-bloom-filters-small-run.

To deduplicate a stream, ask before inserting. So a new line may be thrown away by a false positive, but a repeated line is never kept.

```{=latex}
\begin{algorithm}
\caption{Deduplication with a Bloom filter}
\begin{algorithmic}
\INPUT lines; $m$ bits; hash functions $h_1,\dots,h_k$
\STATE set all $m$ bits to $0$
\FOR{each line $x$, in order}
    \IF{one of the bits $h_1(x),\dots,h_k(x)$ is $0$}
        \STATE keep $x$
        \STATE set the bits $h_1(x),\dots,h_k(x)$ to $1$
    \ELSE
        \STATE drop $x$
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

For $10^9$ lines and a false-positive rate of $1\%$ the filter needs $1.2$ GB, against $8$ GB for storing a 64-bit hash of every line.

How often is a "yes" wrong?

::: {#prp-bloom-false-positive .proposition name="False-positive rate"}

After inserting $n$ items, assuming the hash values are independent and uniform, a query for an item not in the set returns "yes" with probability about
$$
f=\Bigl(1-e^{-kn/m}\Bigr)^{k}.
$$
For fixed $m/n$ this is smallest at $k=(m/n)\ln2$, where $f=2^{-k}=2^{-(m/n)\ln 2}$; reaching a false-positive rate $f$ needs $m/n=\log_2(1/f)/\ln2\approx1.44\log_2(1/f)$ bits per item.

:::

::: {.proof}

1. A given bit is not set by one hash of one item with probability $1-1/m$; after $kn$ hashes it is still $0$ with probability $(1-1/m)^{kn}\approx e^{-kn/m}$.

2. So a bit is $1$ with probability $1-e^{-kn/m}$, and a new item's $k$ bits are all $1$ with probability $(1-e^{-kn/m})^k$ (treating the bits as independent).

3. Write $f=\exp\bigl(k\ln(1-e^{-kn/m})\bigr)$ and put $u=e^{-kn/m}$, so $k=-(m/n)\ln u$ and $\ln f=-(m/n)\ln u\ln(1-u)$. So $f$ is smallest where $g(u)=\ln u\ln(1-u)$ is largest, and $g(u)=g(1-u)$. Its derivative
$$
g'(u)=\frac{\ln(1-u)}{u}-\frac{\ln u}{1-u}
$$
has the sign of $h(u)=(1-u)\ln(1-u)-u\ln u$. Now $h(0^+)=h(\tfrac12)=0$ and $h''(u)=\frac1{1-u}-\frac1u<0$ on $(0,\tfrac12)$, so $h>0$ there, and $h(1-u)=-h(u)$ gives $h<0$ on $(\tfrac12,1)$. Hence $g$ is largest at $u=\tfrac12$, that is $e^{-kn/m}=\tfrac12$ and $k=(m/n)\ln2$.

4. Then $f=(1/2)^k$. Solving $2^{-(m/n)\ln2}=f$ for $m/n$ gives the last statement.

:::

::: {#exm-bloom-numbers .example name="Ten bits per item"}

With $m/n=10$ the optimal $k$ is $10\ln2=6.9$, so use $k=7$: $f=(1-e^{-0.7})^7=0.0082$, below $1\%$. With $k=1$ the rate is $0.095$, with $k=3$ it is $0.017$. More hash functions help up to the optimum. With one hash function the rate is about $n/m$, so doubling the array only halves it; with $k$ hash functions, $k$ fixed, it falls like $(kn/m)^k$, and with $k$ chosen for $m$ it falls exponentially in $m/n$. For $f=10^{-15}$ (the setting used by the Dolma pipeline for paragraphs) about $72$ bits per item and $k\approx50$ hash functions are needed.

:::

::: {#fig-bloom-filters-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,11}{\draw[cell frame] (\i*0.6,0) rectangle (\i*0.6+0.6,0.5);}
\foreach \i in {1,4,9}{\draw[hl cell] (\i*0.6,0) rectangle (\i*0.6+0.6,0.5);}
\node[lab] at (3.6,1.9) {inserted $x$ sets bits 1, 4, 9};
\draw[map] (0.9,1.5) -- (0.9,0.55); \draw[map] (2.7,1.5) -- (2.7,0.55); \draw[map] (5.7,1.5) -- (5.7,0.55);
\node[lab] at (3.6,-0.6) {query $y$: bits 1, 4, 5: bit 5 is $0$, so $y\notin S$};
\end{tikzpicture}
\end{center}
```

A Bloom filter with $m=12$ bits and $k=3$ hash functions: an item is reported present only if all its bits are set

:::
