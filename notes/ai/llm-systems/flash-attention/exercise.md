::: {.problem #prob-cs336a-2-q6 origin="external" source="cs336a-2-q6"}
*Setting, from Section 2.1.2 of the handout:* For all models except in the leaderboard, we'll use a vocabulary size of 10,000 and a batch size of 4, with varying context lengths. The `xl` size has `d_model` 2560, `d_ff` 10240, `num_layers` 32 and `num_heads` 32.

Consider a Transformer with $N$ identical blocks stacked sequentially. Without any checkpointing, all $N$ blocks' worth of residuals are kept alive simultaneously, giving $O(N)$ peak activation memory. We have a free hand to wrap any subset of the forward pass in `checkpoint`, including nesting `checkpoint` calls inside one another.

(a) What checkpointing strategy minimizes peak activation memory, ignoring the compute cost? Describe how you would arrange the `checkpoint` calls (a code sketch is fine), and give the asymptotic peak activation memory and compute of your strategy as a function of $N$. Assume the residuals saved by a single block dominate any per-checkpoint bookkeeping.

*Deliverable:* A 3-5 sentence description of the strategy and its asymptotic peak memory, plus a short code sketch.

(b) Consider the `xl` model config with batch size 4 and sequence length 2048 as above. If you only have the time/compute budget to run one step of recomputation (meaning you may not nest `checkpoint` calls), what is the best checkpointing strategy to reduce peak memory? Profile your run's peak memory to validate your hypothesis. Compare the peak memory of the next smaller and larger checkpointing block sizes to be sure.

*Deliverable:* A 3-5 sentence description of your reasoning along with the measured peak memory for your strategy.
:::
