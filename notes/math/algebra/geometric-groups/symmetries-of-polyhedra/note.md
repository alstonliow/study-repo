---
title: "Symmetry Groups of the Cube and Tetrahedron"
sources: [camia-groups-9]
requires: [math/algebra/group-actions/class-equation-and-p-groups, math/algebra/symmetric-groups/sign-and-alternating-group, math/algebra/group-basics/direct-products]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Chapter 9, in our own wording; proofs written out in steps. -->

Orbit–stabilizer counts the symmetries of a solid, and the action on a few distinguished objects (diagonals, vertices) identifies the group.

::: {#prp-cube-rotations .proposition name="Rotations of the cube"}

The rotation group $G^+$ of the cube has order $24$ and $G^+\cong S_4$.

:::

::: {.proof}

1. $G^+$ acts transitively on the $8$ vertices, and the stabilizer of a vertex consists of the rotations about the diagonal through it: order $3$. By @thm-orbit-stabilizer, $|G^+|=8\cdot3=24$.

2. $G^+$ also acts on the $4$ space diagonals, giving $\varphi\colon G^+\to S_4$.

3. A quarter turn about the axis through two opposite faces permutes the four diagonals in a $4$-cycle $(1\,2\,3\,4)$; a half turn about the axis through the midpoints of two opposite edges swaps two diagonals and fixes the other two, giving a transposition $(1\,2)$.

4. $(1\,2)$ and $(1\,2\,3\,4)$ generate $S_4$, so $\varphi$ is surjective. As $|G^+|=24=|S_4|$, $\varphi$ is an isomorphism.

:::

::: {#fig-symmetries-of-polyhedra-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x={(1cm,0cm)}, y={(0cm,1cm)}, z={(0.45cm,0.35cm)}]
\draw (0,0,0)--(2,0,0)--(2,2,0)--(0,2,0)--cycle;
\draw (0,0,2)--(2,0,2)--(2,2,2)--(0,2,2)--cycle;
\foreach \a/\b/\c in {0/0/0, 2/0/0, 2/2/0, 0/2/0}{\draw (\a,\b,\c)--(\a,\b,2);}
\draw[hl] (0,0,0)--(2,2,2); \draw[hl] (2,0,0)--(0,2,2); \draw[hl] (2,2,0)--(0,0,2); \draw[hl] (0,2,0)--(2,0,2);
\end{tikzpicture}
\end{center}
```

The four space diagonals (thick) are permuted by the rotations, giving $G^+\to S_4$.

:::

::: {#prp-cube-full-symmetries .proposition name="All symmetries of the cube"}

The full symmetry group of the cube (rotations and reflections) is $G\cong S_4\times C_2$, of order $48$. The same holds for the octahedron, the dual solid.

:::

::: {.proof}

1. Let $\tau=-I$, the point reflection in the centre. It is a symmetry and commutes with every symmetry (a linear map commutes with $-I$), and $\tau\notin G^+$ since $\det(-I)=-1$.

2. $G^+\cap\langle\tau\rangle=\{e\}$, and the elements of $G^+$ and $\langle\tau\rangle$ commute, so by @thm-direct-product-theorem $G^+\times\langle\tau\rangle\to G$ is injective.

3. $|G^+\times\langle\tau\rangle|=24\cdot2=48$. A symmetry of the cube is determined by the image of a vertex and then of its three neighbours, giving at most $8\cdot6=48$ symmetries, so the map is onto and $G\cong S_4\times C_2$.

4. The octahedron (centres of the faces of the cube) has exactly the same symmetries as the cube.

:::

::: {#prp-tetrahedron-symmetries .proposition name="Symmetries of the tetrahedron"}

The rotation group of the regular tetrahedron is $A_4$ (order $12$), and the full symmetry group is $S_4$ (order $24$).

:::

::: {.proof}

1. The rotations act transitively on the $4$ vertices with stabilizer the rotations about the axis through that vertex (order $3$), so there are $4\cdot3=12$ of them. The action on vertices is faithful (a rotation fixing all vertices is the identity), so it embeds the group in $S_4$.

2. Rotations about the four vertex axes act on the other three vertices as $3$-cycles, which gives all eight $3$-cycles; half turns about the three axes through midpoints of opposite edges give the three double transpositions. With $e$ these are $12$ distinct elements of $S_4$, i.e. all of $A_4$, which has order $12$; so the rotation group is $A_4$.

3. The plane through two vertices and the midpoint of the opposite edge is a mirror swapping the other two vertices: a reflection acting as a transposition. So all of $S_4$ is realised, and, having order $24$ by orbit–stabilizer (stabilizer of a vertex: symmetries of the triangular base, of order $6$), the full group is $S_4$.

:::
