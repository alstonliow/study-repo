---
title: "PyTorch"
sources: [pytorch-tensors, pytorch-autograd, pytorch-modules, pytorch-optim, pytorch-cross-entropy-loss, pytorch-saving]
requires: [ai/deep-learning/neural-networks]
status: draft
---

<!-- Added 2026-12-25 (path stage 3; the note was approved by the owner on 2026-12-24) from the PyTorch 2.16 documentation (tensors tutorial, autograd mechanics, modules, torch.optim, CrossEntropyLoss, saving and loading), in our own words; the program and the pitfalls are our own, run with torch 2.16.0 on a CPU. -->

Writing every backward pass by hand stops paying off after the first few networks. PyTorch keeps data in tensors, records what is computed from them and finds all gradients itself (@def-backpropagation). One writes the forward pass and the training loop.

## Concepts

::: {#cpt-tensor .concept name="Tensor, dtype and device"}

A *tensor* is a multi-dimensional array (@def-tensor), much like a NumPy array. It has a *dtype* (`float32` for weights and inputs, `int64`, called *long*, for class indices) and a *device*, the CPU or a GPU, where its memory lives. An operation needs its inputs on the same device.

:::

::: {#cpt-autograd .concept name="Autograd"}

The weights of every layer are tensors with `requires_grad=True`. Each operation on such a tensor is recorded as a node of a computation graph (@def-computation-graph). `loss.backward()` runs backpropagation over that graph and **adds** the result to the `.grad` field of each leaf tensor that requires it. Under `torch.no_grad()` nothing is recorded, and `x.detach()` gives the same numbers cut off from the graph.

:::

::: {#cpt-module .concept name="Module and parameter"}

A network is a subclass of `nn.Module`. Layers assigned as attributes in `__init__` have their weights registered as *parameters*; `forward(x)` computes the output, and `model(x)` calls it. `model.parameters()` lists the parameters, and `model.state_dict()` maps names to parameters and stored buffers, such as the running averages of batch normalization.

:::

::: {#cpt-training-mode .concept name="Training and evaluation mode"}

`model.train()` (the default) and `model.eval()` switch the layers that behave differently at the two times: dropout (@def-dropout) and batch normalization (@def-batch-normalization). The mode has nothing to do with gradients, so evaluation code uses both `model.eval()` and `torch.no_grad()`.

:::

::: {#fig-pytorch-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (z) at (0,0) {\texttt{zero\_grad}};
\node[box] (f) at (2.6,0) {forward};
\node[box] (l) at (5.0,0) {loss};
\node[box] (b) at (5.0,-1.4) {\texttt{backward}};
\node[box] (s) at (2.6,-1.4) {\texttt{step}};
\draw[->] (z) -- (f);
\draw[->] (f) -- (l);
\draw[->] (l) -- (b);
\draw[->] (b) -- (s);
\draw[->] (s) -- (z);
\end{tikzpicture}
\end{center}
```

One step of training, repeated for every minibatch.

:::

## Commands

::: {#cmd-tensor .command name="torch.tensor, shape, to"}

`torch.tensor(data)`, `torch.randn(N, D)` and `torch.from_numpy(a)` make tensors; `x.shape` and `x.reshape(N, -1)` inspect and reshape them.

`torch.from_numpy(a)`
: keeps NumPy's dtype, usually `float64`: add `.float()`

`y.long()`
: converts to class indices

`x.to(device)`
: `device` is `"cuda"` if `torch.cuda.is_available()`, else `"cpu"`; move the model and every batch

:::

::: {#cmd-layers .command name="nn layers"}

Layers are modules; `nn.Sequential(...)` chains them.

`nn.Linear(D, M)`
: $XW^{\mathsf T}+\mathbf{b}$ for $X$ of shape $(N,D)$; $W$ has shape $(M,D)$

`nn.ReLU()`
: $\max(x,0)$

`nn.Flatten()`
: $(N,C,H,W)$ to $(N,CHW)$

`nn.Conv2d(C, K, F)`
: @def-convolutional-layer on $(N,C,H,W)$; add `stride=S`, `padding=P`

`nn.MaxPool2d(F)`
: @def-max-pooling with stride $F$

`nn.BatchNorm1d(D)`
: @def-batch-normalization per feature; `BatchNorm2d(C)` per channel

`nn.Dropout(q)`
: drops each entry with probability $q$

`nn.Embedding(V, d)`
: word indices $(N,T)$ to vectors $(N,T,d)$

`nn.LSTM(d, m)`
: @def-lstm; with `batch_first=True` the input is $(N,T,d)$; the weights hold the gates in the order $i,f,g,o$

:::

::: {#cmd-loss .command name="nn.CrossEntropyLoss"}

`nn.CrossEntropyLoss()(logits, y)` is the mean over the batch of @def-cross-entropy-loss.

`logits`
: shape $(N,K)$, any real numbers, not probabilities

`y`
: shape $(N,)$, class indices of dtype long

`reduction="sum"`
: the sum instead of the mean

`ignore_index=p`
: leave out the targets equal to `p`

For @def-sequence-loss, flatten to $(NT,V)$ and $(NT,)$, use both options with `p` the padding index, and divide by $N$.

:::

::: {#cmd-optimizer .command name="torch.optim"}

An optimizer `opt` holds parameters and updates them from their `.grad`.

`SGD(params, lr)`
: stochastic gradient descent; add `momentum=0.9` for momentum. The velocity is stored without the factor `lr`: the same steps as in @prp-momentum-velocity-form as long as `lr` stays constant

`Adam(params, lr)`
: @def-adam; `AdamW` with `weight_decay` is @def-adamw

`opt.zero_grad()`
: clear every `.grad`

`opt.step()`
: one update

:::

::: {#cmd-own-layers .command name="Own layers and optimizers"}

To write a layer without `nn.Linear`, or an optimizer without `torch.optim.AdamW`:

`nn.Parameter(t)`
: a tensor that `parameters()` lists when it is an attribute of a module

`self.register_buffer(name, t)`
: a stored tensor that is not learned, such as a table of sines; it moves with `model.to(device)`

`nn.ModuleList(layers)`
: a list of modules whose parameters are found; those in a plain Python list are not

`nn.init.trunc_normal_(w, std=s, a=-3*s, b=3*s)`
: normal values cut off at `a` and `b`, which are values, not multiples of `std`

`class Opt(torch.optim.Optimizer)`
: `__init__` calls `super().__init__(params, defaults)`. `step` loops over `self.param_groups` and each `group["params"]`, keeps moments in `self.state[p]`, and changes `p` under `torch.no_grad()`

:::

::: {#cmd-save .command name="torch.save, load_state_dict"}

Save the weights, not the model object: `state_dict()` holds the parameters and buffers, and is loaded into a model built the same way.

```python
torch.save(model.state_dict(), path)

state = torch.load(path,
                   weights_only=True)
model.load_state_dict(state)
model.eval()      # before predicting
```

:::

## A complete run

A two-layer network learns XOR, the four points that no linear classifier separates.

```python
import torch
from torch import nn

torch.manual_seed(0)
# XOR: the label is 1 when the two coordinates differ
X = torch.tensor([[0., 0.], [0., 1.],
                  [1., 0.], [1., 1.]])
y = torch.tensor([0, 1, 1, 0])    # dtype long

model = nn.Sequential(
    nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 2))
loss_fn = nn.CrossEntropyLoss()   # wants logits
opt = torch.optim.Adam(model.parameters(), lr=0.05)

model.train()
for step in range(1, 101):
    opt.zero_grad()               # clear .grad
    logits = model(X)             # forward, (4, 2)
    loss = loss_fn(logits, y)     # mean loss
    loss.backward()               # fill .grad
    opt.step()                    # update
    if step in (1, 10, 100):
        print(step, f"{loss.item():.4f}")

model.eval()
with torch.no_grad():             # record nothing
    print(model(X).argmax(dim=1).tolist())
torch.save(model.state_dict(), "tiny.pt")
```

::: {#ses-two-layer-net .session name="The loss falls and the four points are right"}

```
$ python tiny.py
1 0.6872
10 0.6007
100 0.0013
[0, 1, 1, 0]
```

The first loss is close to $\log 2\approx0.693$, as it should be for two classes before any training.

:::

The loop, line by line:

1. `opt.zero_grad()` clears the gradients of the step before.
2. `logits = model(X)` is the forward pass; the graph is recorded on the way.
3. `loss = loss_fn(logits, y)` is one number.
4. `loss.backward()` fills `p.grad` for every parameter `p`.
5. `opt.step()` changes the parameters using those gradients.

With real data the same five lines sit inside `for X, y in loader:`, where a `DataLoader` shuffles the data set and cuts it into minibatches.

Once the layers are not a plain chain, one writes the network as a class (@cpt-module). This one replaces the `nn.Sequential` above:

```python
class TwoLayer(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(2, 8)
        self.fc2 = nn.Linear(8, 2)

    def forward(self, x):
        return self.fc2(torch.relu(self.fc1(x)))

model = TwoLayer()
```

## Pitfalls

::: {#pit-zero-grad .pitfall name="Forgetting zero_grad"}

`backward()` adds to `.grad`. Without `opt.zero_grad()` every step uses the sum of all gradients so far.

:::

::: {#pit-softmax-before-loss .pitfall name="Softmax before the cross entropy loss"}

`nn.CrossEntropyLoss` applies the softmax itself. Given probabilities it applies it twice and raises no error, but the loss cannot fall below a floor (about $1.46$ for ten classes) and learning is slow. Pass the logits.

:::

::: {#pit-label-dtype .pitfall name="Labels of the wrong dtype"}

Class indices must be long. Float labels of shape $(N,)$ are refused (`expected target dtype to be Long or Byte, but got Float`): write `y.long()`.

:::

::: {#pit-eval-mode .pitfall name="Forgetting eval"}

Without `model.eval()` dropout keeps dropping units and batch normalization uses the statistics of the test batch, so predictions change from run to run and depend on the other inputs. Call `model.train()` again before training on.

:::

::: {#pit-dropout-probability .pitfall name="Dropout takes the drop probability"}

`nn.Dropout(0.2)` drops $20\%$ and keeps $80\%$, while @def-dropout writes $p$ for the keep probability: `nn.Dropout(q)` is the layer with $p=1-q$.

:::
