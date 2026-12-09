<!-- Added 2026-12-09: examples after CLRS 3e (Section 11.4, Figure 11.5, the same keys under double hashing) in our own words. -->

::: {#exm-linear-vs-double-hashing .example name="The same six keys under linear probing and double hashing" level="easy"}

*Problem:* A table has $m=13$ slots, numbered $0,\dots,12$, and $h_1(k)=k\bmod13$. Insert the keys $79,69,72,98,50,14$ in this order, first by linear probing ($h(k,i)=(h_1(k)+i)\bmod13$), then by double hashing with the step $h_2(k)=1+(k\bmod11)$, so that probe $i$ looks at slot $(h_1(k)+i\,h_2(k))\bmod13$. Compare the placements of $98$ and $14$.

*Solution:*

1. *Linear probing.* The first hashes are $h_1=1,4,7,7,11,1$ for the six keys. So $79$ goes to slot $1$, $69$ to slot $4$, $72$ to slot $7$.

2. The key $98$ has $h_1=7$, which is taken by $72$, so the next slot $8$ is tried and is free: $98$ goes to slot $8$ after two probes. The key $50$ goes to slot $11$.

3. The key $14$ has $h_1=1$, taken by $79$; slot $2$ is free, so $14$ goes there after two probes. The table holds $79$ in $1$, $14$ in $2$, $69$ in $4$, $72$ in $7$, $98$ in $8$ and $50$ in $11$. The occupied slots $7,8$ and $1,2$ form *clusters*: a later key hashing to $7$ or $8$ must pass over both items of the first cluster.

4. *Double hashing.* The key $98$ has $h_1=7$ and step $h_2=1+(98\bmod11)=1+10=11$. Slot $7$ is taken; the next probe is $(7+11)\bmod13=5$, which is free. So $98$ goes to slot $5$, away from the item $72$ at $7$.

5. The key $14$ has $h_1=1$ and step $h_2=1+(14\bmod11)=4$. Slot $1$ is taken by $79$; the next probe $(1+4)\bmod13=5$ is taken by $98$; the next $(1+8)\bmod13=9$ is free. So $14$ goes to slot $9$ after three probes.

6. *Comparison.* The two schemes use two and three probes for $14$ here, and on this small table the winner is linear probing. The difference is in the long run: with linear probing, probe sequences starting in the same cluster follow the same path, whereas with double hashing two keys with the same first slot continue with different steps (here $14$ jumps by $4$, and a key with $h_1=1$ and step $5$ would jump to slot $6$), so the clusters do not merge so easily. Linear probing wins instead on memory locality, since its probes are in consecutive slots; the expected cost of linear probing under random hashing is in @thm-linear-probing.

:::
