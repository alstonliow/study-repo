<!-- 2026-12-30: our own run of the sweep. -->

::: {#exm-segment-intersection-sweep .example name="A meeting found when a segment leaves" level="easy"}

*Problem:* Run the sweep of @thm-any-segments-intersect on $a$ from $(0,6)$ to $(9,0)$, $b$ from $(2,0)$ to $(8,5)$, $c$ from $(1,3)$ to $(3,3)$ and $d$ from $(0,8)$ to $(10,9)$.

*Solution:*

1. The ends in $(x,y)$ order begin $(0,6)$, $(0,8)$, $(1,3)$, $(2,0)$, $(3,3)$.

2. Each row is one end. The set is listed from bottom to top.

| end | action | set after | pairs tested | meet |
|---|---|---|---|---|
| $(0,6)$ | insert $a$ | $a$ | none | |
| $(0,8)$ | insert $d$ | $a,d$ | $(a,d)$ | no |
| $(1,3)$ | insert $c$ | $c,a,d$ | $(c,a)$ | no |
| $(2,0)$ | insert $b$ | $b,c,a,d$ | $(b,c)$ | no |
| $(3,3)$ | erase $c$ | $b,a,d$ | $(b,a)$ | yes |

3. The places come from orientations. For $d$: the ends of $a$ with $(0,8)$ give $18>0$, so $d$ is above $a$. For $c$: with $(1,3)$, $a$ gives $-21$ and $d$ gives $-51$, so $c$ is below both. For $b$: with $(2,0)$, $c$, $a$ and $d$ give $-6,-42,-82$.

4. While $c$ lies between $b$ and $a$, those two are not neighbours and are never tested. Erasing $c$ makes them neighbours. The sweep returns true at $x=3$, before the line reaches their meeting point $(46/9,70/27)$.

:::
