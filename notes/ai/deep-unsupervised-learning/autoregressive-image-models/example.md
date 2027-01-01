<!-- Added 2027-01-01: own example, computed by script. -->

::: {#exm-autoregressive-image-models-mask .example name="A type-A mask on a 3 by 3 image"}

*Problem:* The image has the rows $(1,0,1)$, $(1,1,0)$, $(0,1,1)$. Apply one $3\times3$ filter with the type-A mask (@def-masked-convolution), zero padding, and all kept weights equal to $1$. Then change the last pixel and compare.

*Solution:*

1. The kept taps are up-left, up, up-right and left. Each output is the sum of the image values at these four places, with $0$ outside the image.

| row | image | output |
|---|---|---|
| 1 | 1 0 1 | 0 1 0 |
| 2 | 1 1 0 | 1 3 2 |
| 3 | 0 1 1 | 2 2 2 |

2. At the centre the four values are $1,0,1$ (row above) and $1$ (left), so the output is $3$. The centre pixel itself is not used.

3. Change the last pixel, row 3 and column 3, from $1$ to $0$. No output changes: no output reads a pixel at its own place or later in raster order.

:::
