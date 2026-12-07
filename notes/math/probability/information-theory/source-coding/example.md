<!-- Own example (source keys eecs126-7, eecs126d-10, in note.md). -->

::: {#exm-huffman-five .example name="Five symbols"}
For probabilities $0.4,0.2,0.2,0.1,0.1$, Huffman merges $0.1+0.1=0.2$, then two of the three $0.2$'s into $0.4$, then $0.2+0.4=0.6$, then $0.4+0.6$. One resulting set of lengths is $2,2,2,3,3$, with mean $2.2$ bits, against $H(X)\approx2.122$ bits.
:::
