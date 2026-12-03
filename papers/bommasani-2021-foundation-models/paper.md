---
id: pap-bommasani-2021-foundation-models
title: On the Opportunities and Risks of Foundation Models
about: res-bommasani-2021-foundation-models
status: draft
---

## Problem

By 2021 a few very large models, such as BERT and GPT-3, trained once on broad data, were being adapted to a wide range of tasks.
This changed how AI systems were built, but there was no common name for the class of models and no systematic account of what it meant: what such models can do, how they are built and adapted, and what risks follow when many systems depend on the same few models.
This is a report of more than a hundred authors from one university centre, not a paper with a single technical result.

## Key idea

Name the class: a foundation model is a model trained on broad data, usually by self-supervision at scale, that can be adapted to a wide range of downstream tasks (@def-foundation-model).
The word "foundation" stresses that such a model is central to the systems built on it, and also that it is unfinished on its own.
The report then describes the shift through two ideas (@rmk-emergence-homogenization):

- **Emergence**: a system's behaviour is induced by training rather than built in, and in foundation models capabilities such as in-context learning appear that were not trained for directly.
- **Homogenization**: methods consolidate. Machine learning unified the learning algorithm, deep learning the architecture, and foundation models unify the model itself, so improvements and defects alike pass to every adapted system.

## Method

1. A historical argument (§1.1): the path from machine learning through deep learning to foundation models, driven by transfer learning, self-supervision and scale (hardware, the Transformer of @pap-vaswani-2017-attention, and data).
2. A survey in four parts (§1.4): capabilities (language, vision, robotics, reasoning, interaction), applications (healthcare, law, education), technology (modelling, training, adaptation such as @def-adaptation-methods, evaluation, systems, data, security, robustness, interpretability) and society (inequity, misuse, environment, legality, economics, ethics).
3. Each part is written by its own group of authors and combines a literature review with open problems.

## Results

The report has no experiments.
Its results are the term itself, the framing by emergence and homogenization, and a map of open research questions in each of the four parts.

## Limitations

- The term was contested when it appeared: critics argued that it overstates how well understood these models are and that "large pretrained model" would do.
- As a survey written in 2021, the technical sections predate instruction tuning and reinforcement learning from human feedback (@def-rlhf) at scale, which changed how such models are adapted.
- The parts are uneven in depth, and claims about emergence are qualitative; later work questioned whether some abilities really appear abruptly with scale.

## Impact

The term "foundation model" was widely adopted, in research, by industry and in regulation, and the report is a standard reference for the paradigm described in @sec-ai-language-models-foundation-models.
Its emphasis on homogenization, that the defects of one model are inherited by everything built on it, became a common argument for evaluating and auditing such models before deployment.
