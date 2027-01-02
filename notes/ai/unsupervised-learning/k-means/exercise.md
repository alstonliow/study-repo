::: {.problem #prob-cs229hw-3-q4 origin="external" source="cs229hw-3-q4"}
**K-Means Clustering**

In this problem you’ll implement the K-means clustering algorithm on a synthetic data set. There is code and data for this problem in the `q4/` directory. Run `load 'X.dat';` to load the data file for clustering. Implement the `[clusters, centers] = k_means(X, k)` function in this directory. As input, this function takes the $m\times n$ data matrix `X` and the number of clusters `k`. It should output a $m$ element vector, `clusters`, which indicates which of the clusters each data point belongs to, and a $k\times n$ matrix, `centers`, which contains the centroids of each cluster. Run the algorithm on the data provided, with $k=3$ and $k=4$. Plot the cluster assignments and centroids for each iteration of the algorithm using the `draw_clusters(X, clusters, centroids)` function. For each $k$, be sure to run the algorithm several times using different initial centroids.

*Note (these notes):* The `q4/` directory is in [PS3-data.zip](https://see.stanford.edu/materials/aimlcs229/PS3-data.zip) on the course site.
:::
