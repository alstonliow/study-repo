<!-- Added 2026-12-09: examples after CLRS 3e (Section 15.5, Figures 15.9 and 15.10) in our own words. -->

::: {#exm-optimal-bst-misses .example name="Five keys with search misses" level="hard"}

*Problem:* Five keys $k_1<\dots<k_5$ are searched with probabilities $0.15,\,0.10,\,0.05,\,0.10,\,0.20$. A search may also miss: it falls strictly between neighbouring keys, into one of six gaps $d_0,\dots,d_5$ ($d_0$ before $k_1$, $d_5$ after $k_5$), with probabilities $0.05,\,0.10,\,0.05,\,0.05,\,0.05,\,0.10$. A miss in a gap costs one more than the number of key nodes passed (the empty place where it ends counts as a node), and the gap hangs below a key as an empty child. Find the tree with the least expected number of nodes visited, extending @exm-optimal-bst to misses.

*Solution:*

1. Work in hundredths, so the key weights are $p_1,\dots,p_5=15,10,5,10,20$ and the gap weights $q_0,\dots,q_5=5,10,5,5,5,10$; all weights sum to $100$.

2. A subtree on $k_i,\dots,k_j$ owns the keys $i..j$ and the gaps $d_{i-1},\dots,d_j$. Let $W(i,j)=p_i+\dots+p_j+q_{i-1}+\dots+q_j$ be its weight, and $e(i,j)$ its least cost. With root $k_r$ every item of the subtree sits one level deeper than in its own subtree, so as in @exm-optimal-bst
   $$e(i,j)=W(i,j)+\min_{i\le r\le j}\bigl\{e(i,r-1)+e(r+1,j)\bigr\},\qquad e(i,i-1)=q_{i-1}.$$
   An empty subtree is the single gap $d_{i-1}$, which is why the base case is $q_{i-1}$ and not $0$.

3. Base cases: $e(1,0),\dots,e(5,4)$ and $e(6,5)$ are $5,10,5,5,5,10$.

4. One key: $e(i,i)=W(i,i)+e(i,i-1)+e(i+1,i)$. For $i=1$: $W=15+5+10=30$, so $e(1,1)=30+5+10=45$. Likewise $e(2,2)=25+10+5=40$, $e(3,3)=15+5+5=25$, $e(4,4)=20+5+5=30$, $e(5,5)=35+5+10=50$.

5. Two keys, $e(3,4)$ with $W(3,4)=5+10+5+5+5=30$: root $k_3$ gives $e(3,2)+e(4,4)=5+30=35$, root $k_4$ gives $e(3,3)+e(5,4)=25+5=30$. So $e(3,4)=30+30=60$ with root $k_4$. For $e(1,2)$, with $W(1,2)=45$: root $k_1$ gives $e(1,0)+e(2,2)=5+40=45$ and root $k_2$ gives $e(1,1)+e(3,2)=45+5=50$, so $e(1,2)=45+45=90$ with root $k_1$. The remaining cells are $e(2,3)=70$ (root $k_2$) and $e(4,5)=90$ (root $k_5$).

6. Three keys: $e(1,3)=125$ with root $k_2$; $e(2,4)=120$ (a tie between roots $k_2$ and $k_3$); $e(3,5)=130$ with root $k_5$. Four keys: $e(1,4)=175$ with root $k_2$ and $e(2,5)=200$ with root $k_4$.

7. All five keys, $W(1,5)=100$. The candidate roots give $e(i,r-1)+e(r+1,5)$ equal to
   $e(1,0)+e(2,5)=5+200=205$ for $k_1$; $e(1,1)+e(3,5)=45+130=175$ for $k_2$; $e(1,2)+e(4,5)=90+90=180$ for $k_3$; $e(1,3)+e(5,5)=125+50=175$ for $k_4$; $e(1,4)+e(6,5)=175+10=185$ for $k_5$.
   The least is $175$, so $e(1,5)=100+175=275$, an expected cost of $2.75$, with root $k_2$ (root $k_4$ ties).

8. Tree for root $k_2$: its left subtree is $k_1$ alone; its right subtree is the optimal tree on $k_3,k_4,k_5$, whose root is $k_5$ (cost $130$) with left child $k_4$ and, below $k_4$, left child $k_3$. The expected cost $2.75$ beats the best tree rooted at the most likely key $k_5$, which costs $\frac{100+185}{100}=2.85$.

:::
