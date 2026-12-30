---
title: "Suffix Arrays and the LCP Array"
sources: [cs97si-10, vladu2005-sa]
requires: [cs/strings/suffix-tries, cs/sorting/radix-sort, cs/range-queries/range-minimum-query]
aliases: [cs/algorithm-topics/suffix-arrays]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 10, and the suffix-array article it links (Vladu and Negruşeri 2005), in our own wording; proofs written out in steps. Kasai's LCP algorithm, the example and the figure are our own additions; values checked by computation. -->

A suffix array lists the suffixes of a text in sorted order, by their starting positions. It takes $n$ integers, where a suffix trie can take $\Theta(n^2)$ nodes, and with its LCP array it answers most of the same questions.

::: {#def-suffix-array .definition name="Suffix array, LCP array"}

For a string $T$ of length $n$, the *suffix array* is the permutation $\mathrm{SA}$ of $0,\dots,n-1$ with $T[\mathrm{SA}[0]..]<T[\mathrm{SA}[1]..]<\dots$ in lexicographic order. The *LCP array* has $\mathrm{LCP}[k]$ = the length of the longest common prefix of the suffixes at $\mathrm{SA}[k-1]$ and $\mathrm{SA}[k]$, for $1\le k<n$.

:::

::: {#def-prefix-doubling .definition name="Prefix doubling"}

Let $r_k(i)$ be the rank of the length-$k$ prefix $T[i..i+k-1]$ among all such prefixes (a prefix running past the end is padded with a symbol smaller than every character, and equal prefixes get equal ranks). Start with $r_1(i)$ = rank of the character $T[i]$. Given $r_k$, sort the positions by the pair $\bigl(r_k(i),r_k(i+k)\bigr)$ (with $r_k(i+k)=0$ when $i+k\ge n$) and let $r_{2k}(i)$ be the rank of that pair. Stop when all ranks differ; the sorted order is $\mathrm{SA}$.

:::

```{=latex}
\begin{algorithm}
\caption{Suffix array by prefix doubling}
\begin{algorithmic}
\INPUT A string $T$ of length $n$
\OUTPUT Its suffix array $\mathrm{SA}$
\STATE $r(i)\gets$ rank of the letter $T[i]$, from $1$; $k\gets1$
\STATE $\mathrm{SA}\gets(0,1,\dots,n-1)$
\REPEAT
    \STATE sort $\mathrm{SA}$ by $\bigl(r(i),r(i+k)\bigr)$ \COMMENT{$r=0$ past the end}
    \STATE $r'(\mathrm{SA}[0])\gets1$
    \FOR{$j=1$ \TO $n-1$}
        \STATE $x\gets\mathrm{SA}[j-1]$; $y\gets\mathrm{SA}[j]$
        \STATE $r'(y)\gets r'(x)+[\text{pairs of }x,y\text{ differ}]$
    \ENDFOR
    \STATE $r\gets r'$; $k\gets2k$
\UNTIL{$r(\mathrm{SA}[n-1])=n$}
\RETURN $\mathrm{SA}$
\end{algorithmic}
\end{algorithm}
```

::: {#thm-prefix-doubling .theorem name="Prefix doubling"}

Prefix doubling returns the suffix array after at most $\lceil\log_2n\rceil+1$ rounds. With a comparison sort each round costs $O(n\log n)$, in total $O(n\log^2n)$; with a two-pass radix sort on the pairs (@sec-cs-sorting-radix-sort) each round costs $O(n)$, in total $O(n\log n)$.

:::

::: {.proof}

1. *Ranks stay correct.* The length-$2k$ prefix at $i$ is the length-$k$ prefix at $i$ followed by the length-$k$ prefix at $i+k$. Comparing two such strings lexicographically compares the first halves and, if equal, the second halves, which is exactly the order of the pairs $(r_k(i),r_k(i+k))$. Padding by the smallest symbol makes a shorter string precede its extensions, as rank $0$ does. So $r_{2k}$ ranks the length-$2k$ prefixes, by induction from $r_1$.

2. *Termination.* Once $k\ge n$, the length-$k$ prefix at $i$ is the whole suffix at $i$, padded; distinct suffixes have distinct lengths, so they are distinct strings and all ranks differ. The loop stops after at most $\lceil\log_2n\rceil+1$ rounds, possibly earlier.

3. *Order.* When all ranks differ, sorting by them sorts the suffixes, since two suffixes differ within their first $k$ characters (or one is a prefix of the other, which the padding orders first).

4. *Cost.* Each round is one sort of $n$ pairs and one pass; ranks are at most $n$, so radix sort applies.

:::

::: {#thm-kasai .theorem name="LCP array in linear time (Kasai et al.)"}

Let $\mathrm{rank}$ be the inverse of $\mathrm{SA}$. Process the positions $i=0,1,\dots,n-1$ in text order, keeping a counter $h$: if $\mathrm{rank}(i)>0$, let $j=\mathrm{SA}[\mathrm{rank}(i)-1]$, increase $h$ while $i+h<n$, $j+h<n$ and $T[i+h]=T[j+h]$, set $\mathrm{LCP}[\mathrm{rank}(i)]=h$, and then decrease $h$ by one if $h>0$ (if $\mathrm{rank}(i)=0$, set $h=0$). This computes the LCP array in $O(n)$ time.

:::

::: {.proof}

1. *Key fact.* If the suffix at $i$ shares $h>0$ characters with its predecessor in sorted order (starting at $j$), then the suffix at $i+1$ shares at least $h-1$ characters with *its* predecessor. Indeed, deleting the first (common) character of both, the suffix at $j+1$ precedes the suffix at $i+1$ and agrees with it on $h-1$ characters; every suffix sorted between them agrees with the suffix at $i+1$ on at least those $h-1$ characters too, in particular its immediate predecessor.

2. *Correctness.* So starting the comparison at $h-1$ skips only characters known to match, and the loop extends $h$ to the exact common length.

3. *Time.* $h$ never exceeds $n$, it decreases at most $n$ times by one, and every successful comparison increases it, so there are at most $2n$ successful comparisons and $n$ failing ones.

:::

The rounds on $banana$, with its suffix and LCP arrays and a picture of them, are in @exm-suffix-arrays-1.

## Finding a pattern

<!-- Added 2026-12-30: block search, common prefix of two suffixes and LCP intervals, in our own words; checked by script against brute force. TODO: add a source. -->

The suffixes that begin with a pattern $P$ stand together in $\mathrm{SA}$. They form a *block* of ranks $[lo,hi)$. Cut every suffix to its first $|P|$ letters (or fewer at the end of $T$). These cut strings are still in sorted order, so two binary searches find the block.

```{=latex}
\begin{algorithm}
\caption{The block of a pattern}
\begin{algorithmic}
\INPUT $T$, $\mathrm{SA}$, pattern $P$
\PROCEDURE{Bound}{$\mathit{after}$}
    \STATE $x\gets0$; $y\gets n$
    \WHILE{$x<y$}
        \STATE $h\gets\lfloor(x+y)/2\rfloor$
        \STATE $w\gets$ at most $|P|$ letters of $T$ from $\mathrm{SA}[h]$
        \IF{$w<P$, or $\mathit{after}$ and $w=P$}
            \STATE $x\gets h+1$
        \ELSE
            \STATE $y\gets h$
        \ENDIF
    \ENDWHILE
    \RETURN $x$
\ENDPROCEDURE
\STATE $lo\gets$ \CALL{Bound}{false}; $hi\gets$ \CALL{Bound}{true}
\end{algorithmic}
\end{algorithm}
```

This takes $O(|P|\log n)$ time. $P$ occurs $hi-lo$ times. Its first occurrence is $\min\mathrm{SA}[lo..hi-1]$, a range minimum (@sec-cs-range-queries-range-minimum-query).

## Common prefixes and substrings

::: {#prp-suffix-arrays-lcp-range .proposition name="Common prefix of two suffixes"}

For ranks $p<q$, the longest common prefix of the suffixes at $\mathrm{SA}[p]$ and $\mathrm{SA}[q]$ has length $\min\mathrm{LCP}[p+1..q]$.

:::

::: {.proof}

1. Let $d$ be that length. Every suffix sorted between the two begins with the same $d$ letters. So each of $\mathrm{LCP}[p+1],\dots,\mathrm{LCP}[q]$ is at least $d$.

2. If all of them were at least $d+1$, neighbour after neighbour would agree on $d+1$ letters, and so would the two ends.

:::

Set $\mathrm{LCP}[0]=0$. The suffix at rank $k$ has $n-\mathrm{SA}[k]$ prefixes, and the first $\mathrm{LCP}[k]$ of them already occur at rank $k-1$. The others are longer than any prefix shared with an earlier rank (@prp-suffix-arrays-lcp-range), so they are new. Hence $T$ has $\binom{n+1}{2}-\sum_k\mathrm{LCP}[k]$ distinct substrings ($21-6=15$ for $banana$). The longest repeated substring has length $\max_k\mathrm{LCP}[k]$. For the longest common substring of $A$ and $B$, take the suffix array of $A\#B$ with a new letter $\#$. It is the largest LCP between neighbours that start in different strings.

## LCP intervals

Many questions need, for every distinct substring, how often it occurs. Substrings that share a block can be handled together. Take a block $[lo,hi)$ and let $m$ be the length of the common prefix of all its suffixes. Suppose the block is exactly the set of suffixes beginning with the first $d+1$ of these letters. Then each prefix of length $d+1,\dots,m$ occurs exactly $hi-lo$ times. Longer prefixes split the block: cut it before every rank $i$ with $\mathrm{LCP}[i]=m$.

```{=latex}
\begin{algorithm}
\caption{Visiting the LCP intervals}
\begin{algorithmic}
\INPUT $\mathrm{SA}$, $\mathrm{LCP}$
\PROCEDURE{Visit}{$lo,hi,d$}
    \IF{$hi-lo=1$}
        \STATE $m\gets n-\mathrm{SA}[lo]$
    \ELSE
        \STATE $m\gets\min\mathrm{LCP}[lo+1..hi-1]$
    \ENDIF
    \STATE report: lengths $d+1..m$, each $hi-lo$ times
    \IF{$hi-lo>1$}
        \STATE $i\gets lo$
        \WHILE{$i<hi$}
            \STATE $j\gets$ first $t$ in $(i,hi)$ with $\mathrm{LCP}[t]=m$
            \STATE (if there is none, $j\gets hi$)
            \STATE \CALL{Visit}{$i,j,m$}; $i\gets j$
        \ENDWHILE
    \ENDIF
\ENDPROCEDURE
\STATE \CALL{Visit}{$0,n,0$}
\end{algorithmic}
\end{algorithm}
```

::: {#prp-suffix-arrays-intervals .proposition name="LCP intervals"}

Every distinct non-empty substring is reported in exactly one call, with its number of occurrences. There are fewer than $2n$ calls.

:::

::: {.proof}

1. A child of a call is a longest run with no cut inside. Its suffixes agree on $m+1$ letters, or it is one suffix of length $m$. So it is exactly the block of a prefix of length $m+1$ (in the second case there is nothing longer to report).

2. Hence in every call the lengths $d+1..m$ give strings whose block is $[lo,hi)$. At the root this is clear, since the block is all ranks.

3. A substring $u$ is found by going from the root into the child that holds its block, until $m\ge|u|$. Blocks of different children are disjoint, so no other call reports $u$.

4. A call with $hi-lo>1$ has a cut, so at least two children. The leaves are at most $n$, so there are fewer than $2n$ calls.

:::

To find $m$ and the cuts, build a sparse table (@thm-sparse-table) on $\mathrm{LCP}$ that returns the leftmost minimum (keep the left one on ties). Then ask for the minimum on $[i+1,hi-1]$: it is a cut if its value is $m$. Each call costs $O(1)$ per child, so the total is $O(n\log n)$ with the table. The recursion can be $n$ deep. All three methods are run on one string in @exm-suffix-arrays-intervals.
