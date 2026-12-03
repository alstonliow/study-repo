---
id: pap-mnih-2013-dqn
title: Playing Atari with Deep Reinforcement Learning
about: res-mnih-2013-dqn
status: draft
---

## Problem

Reinforcement learning from raw sensory input, such as the pixels of a screen, had relied on hand-made features with linear value functions.
Deep networks had learned features from pixels for supervised tasks, but reinforcement learning breaks their usual assumptions.
The reward is a sparse, delayed scalar rather than a label per input; consecutive states are strongly correlated; and the data distribution moves as the agent's behaviour changes.
Earlier attempts to combine Q-learning (@def-q-learning) with nonlinear function approximation were known to diverge, so most work had used linear approximators.

## Key idea

Train a convolutional network to approximate the action-value function directly from pixels with Q-learning (@def-q-network), and decorrelate the training data with experience replay (@def-experience-replay).
Every transition is stored in a large memory, and each update uses a minibatch drawn at random from it.
This reuses each experience many times, breaks the correlation between consecutive samples (@prp-replay-variance), and averages the training distribution over many past behaviours instead of following the current policy.

## Method

1. The state is the stack of the last four preprocessed frames: each $210\times160$ colour screen is turned grey, scaled down and cropped to $84\times84$ (§4.1).
2. The network maps this stack to one output per action, so a single forward pass gives the values of all actions: two convolutional layers (@def-convolutional-layer) and one fully connected layer of $256$ rectified units, then a linear output layer (§4.1).
3. The loss at each step is the squared difference between the network's value for the taken action and the Q-learning target, reward plus discounted maximum of the network's values at the next state (§2, Algorithm 1).
4. The agent acts $\epsilon$-greedily (@def-epsilon-greedy), with $\epsilon$ falling from $1$ to $0.1$ over the first million frames; the replay memory holds the last million frames, and updates use RMSProp (@def-adagrad-rmsprop) on minibatches of $32$ (§5).
5. Rewards are clipped to $-1$, $0$ or $1$ so that one learning rate works for every game, and the agent chooses an action on every fourth frame only (§5).
6. The same architecture and hyperparameters are used for all seven games, apart from the frame skip in Space Invaders (§5).

## Results

- On seven Atari 2600 games, DQN beats the previous learning methods, which used hand-made features of the screen, on all seven (Table 1).
- Its best single episodes beat an evolutionary method on six of the seven games, the exception being Space Invaders (Table 1).
- It scores above an expert human player on Breakout, Enduro and Pong, and well below on Beam Rider, Q*bert, Seaquest and Space Invaders (Table 1).
- Training was stable in every experiment: the average maximum predicted value on a fixed set of states rises smoothly, while the average episode reward is noisy (Figure 2, §5.1).
- The learned values follow game events, rising when an enemy appears and peaking as a torpedo is about to hit it (Figure 3, §5.2).

## Limitations

- There is no convergence guarantee; stability is shown only empirically (§5.1).
- Clipped rewards hide the difference between small and large rewards (§5).
- The target uses the same network that is being trained; the later journal version added a separate, periodically updated target network to make training more stable.
- Seven games and one evaluation protocol only; the agent remains far below a human on games that need long-term planning, such as Q*bert and Seaquest.
- Uniform sampling from the memory treats every transition alike, however much there is to learn from it.

## Impact

The paper started deep reinforcement learning: a single network, learning from pixels and score alone, playing several games with one set of settings.
Its 2015 journal version extended the method to 49 games with a target network, and a line of improvements followed, such as double Q-learning, prioritised replay and duelling networks.
Experience replay and the target network remain standard parts of off-policy deep reinforcement learning (@sec-ai-reinforcement-learning-deep-q-networks).

## Reading guide

### @res-mnih-2013-dqn-introduction

States the three obstacles for deep learning in reinforcement learning, delayed rewards, correlated samples and a moving data distribution, and names experience replay as the answer to the last two.
The last paragraph fixes the ambition: one network, many games, no game-specific input.

### @res-mnih-2013-dqn-background

The standard setup in a page: the screen alone does not show the full state, so a sequence of screens is the state of an MDP (@def-mdp).
Then the Bellman equation, value iteration (@def-value-iteration), and the Q-learning loss of Equation 2 with its moving target; this loss is what the rest of the paper minimises.

### @res-mnih-2013-dqn-related-work

TD-Gammon's success and the failures that followed, the divergence results for Q-learning with nonlinear approximators, and neural fitted Q-iteration, the closest earlier method, which used batch updates on features learned separately.

### @res-mnih-2013-dqn-deep-q-learning

Algorithm 1 is the method (@def-experience-replay): store each transition, train on random minibatches from the memory, act $\epsilon$-greedily.
The three advantages listed after it, data reuse, lower variance (@prp-replay-variance) and no feedback loop between parameters and data, are the core argument of the paper.

### @res-mnih-2013-dqn-architecture

Preprocessing to a stack of four $84\times84$ frames, and the choice of one output per action so that one forward pass values every action (@def-q-network).
The layer sizes are given in the text; the network is small by later standards.

### @res-mnih-2013-dqn-experiments

The shared settings for all seven games: clipped rewards, RMSProp, the $\epsilon$ schedule, ten million frames of training, a million-frame memory, and frame skipping.

### @res-mnih-2013-dqn-training-stability

Figure 2 contrasts a noisy measure, average episode reward, with a smooth one, the average maximum predicted value on fixed states; the authors report no divergence in any run.

### @res-mnih-2013-dqn-value-function

Figure 3 follows the predicted value through a short stretch of Seaquest: it rises when an enemy appears and peaks just before the torpedo hits.

### @res-mnih-2013-dqn-main-evaluation

Table 1 against methods with hand-made features, an evolutionary method, a random policy and a human player.
Note the two halves of the table: average scores under an $\epsilon$-greedy policy, and best single episodes.

### @res-mnih-2013-dqn-conclusion

A short summary: a new model and training method for reinforcement learning from pixels, the best results on six of seven games, with no per-game tuning.
