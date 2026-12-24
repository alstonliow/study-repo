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
The report then describes the shift through two ideas (@sec-ai-language-models-foundation-models):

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

## Reading guide

### @res-bommasani-2021-foundation-models-introduction

Gives the definition (@def-foundation-model) with BERT, GPT-3 and CLIP as examples, and the argument that what is new is scale and scope, not the technique.
The footnote on the name explains why "foundation": central, yet unfinished.

### @res-bommasani-2021-foundation-models-emergence-and-homogenization

The section to read if you read one (@sec-ai-language-models-foundation-models).
Figure 1 tells the history as two trends: what a system does is increasingly induced rather than written, and methods converge, first on learning algorithms, then architectures, then whole pretrained models.

### @res-bommasani-2021-foundation-models-social-impact

Figure 3 draws the ecosystem from data creation through training and adaptation to deployment, with people at both ends.
Keep it in mind for part 5: harms arise in adapted systems, but their causes may lie upstream.

### @res-bommasani-2021-foundation-models-future

Who will shape these models: building them happens almost only in industry, and the authors argue that academia needs shared computing infrastructure to take part.
They also note that basic norms, such as when a model is safe to release, do not exist yet.

### @res-bommasani-2021-foundation-models-report-overview

Figure 4 maps the four parts and their sections; use it to pick the sections you need, since each was written by a different group and they can be read on their own.

### @res-bommasani-2021-foundation-models-capabilities

A short map of part 2: language, vision, robotics, reasoning, interaction, and a philosophical section on understanding.

### @res-bommasani-2021-foundation-models-language

Compares language models with how people use and acquire language: foundation models changed natural language processing, but they need far more data than children, and many of the world's languages and varieties are poorly covered.

### @res-bommasani-2021-foundation-models-vision

Vision models trained by self-supervision on images, video and other sensors, with room to grow toward reasoning about time and common sense; links to the multimodal models of the report's day.

### @res-bommasani-2021-foundation-models-robotics

Robotics lacks the large, varied data that text and images have; the section discusses where it could come from (simulation, robot interaction, human video, language) and what a robotics foundation model could do.

### @res-bommasani-2021-foundation-models-reasoning-and-search

Reasoning as search, for example in theorem proving and program synthesis, where a learned model could guide the search; Figure 9 uses geometry to show how several modalities could help.

### @res-bommasani-2021-foundation-models-interaction

How foundation models change building and using AI applications: prototyping gets easier for non-specialists, and the line between developer and user starts to blur.

### @res-bommasani-2021-foundation-models-philosophy

Asks whether a model trained only on form can come to understand meaning, and lays out the positions without settling the question; useful background for reading claims about model "understanding".

### @res-bommasani-2021-foundation-models-applications

A short map of part 3: healthcare, law and education, each with opportunities and concerns.

### @res-bommasani-2021-foundation-models-healthcare

Figure 12 lays out data sources and tasks; the section separates care delivery from biomedical research and stresses privacy, interpretability and the cost of errors.

### @res-bommasani-2021-foundation-models-law

Walks through a civil case in the United States (Figure 13) to show where models could help, and why long documents, legal reasoning and accountability make this domain hard.

### @res-bommasani-2021-foundation-models-education

Models of subject matter and of teaching could support students and teachers, but there is little suitable educational data, and the risks to learners need care.

### @res-bommasani-2021-foundation-models-technology

A short map of part 4, from architecture and training through adaptation and evaluation to safety and theory.

### @res-bommasani-2021-foundation-models-modeling

Figure 17 names five properties a foundation model needs: expressivity, scalability, multimodality, memory and compositionality, with the Transformer (@pap-vaswani-2017-attention) as the current answer to several of them.

### @res-bommasani-2021-foundation-models-training

Training objectives such as next-word prediction (@pap-brown-2020-few-shot) and masked prediction (@pap-devlin-2019-bert): what they should achieve, the design trade-offs between them, and open directions.

### @res-bommasani-2021-foundation-models-adaptation

From prompting to full fine-tuning, with lightweight methods in between (@def-adaptation-methods, @def-in-context-learning).
Note the uses of adaptation beyond tasks: updating knowledge, correcting behaviour, and meeting deployment constraints.

### @res-bommasani-2021-foundation-models-evaluation

Separates evaluating the foundation model itself from evaluating the systems adapted from it, and argues that comparisons should count the data and compute spent on adaptation, not only accuracy.

### @res-bommasani-2021-foundation-models-systems

Figure 19 is the key point: model size and training compute grow far faster than hardware, so training needs parallelism over many accelerators (@def-data-parallelism, @def-tensor-parallelism) and co-design of models, software and hardware.

### @res-bommasani-2021-foundation-models-data

Argues for treating data as a managed resource with documentation, quality control and governance across its life cycle, rather than scraping more of it (compare @def-data-pipeline).

### @res-bommasani-2021-foundation-models-security-and-privacy

Uses the confidentiality, integrity and availability triad: a model that many systems depend on is a single point of failure, open to poisoning and to leaking its training data.

### @res-bommasani-2021-foundation-models-robustness

Foundation models are often more robust to distribution shift than models trained on one task, but not robust enough; the section reviews where they help and where they do not.

### @res-bommasani-2021-foundation-models-safety-and-alignment

Frames long-term safety for general models: making their goals match human intentions, and the risk that capabilities emerge before they are understood.

### @res-bommasani-2021-foundation-models-theory

Proposes to study pretraining and adaptation as separate stages linked by an interface, and lists what theory cannot yet explain, notably in-context learning.

### @res-bommasani-2021-foundation-models-interpretability

Because one model serves many tasks in many ways, explaining its behaviour is harder than for a task-specific model; the section separates explaining one behaviour from explaining the model's general mechanisms.

### @res-bommasani-2021-foundation-models-society

A short map of part 5; its premise is that foundation models are intermediate products, so their social effects are hard to trace.

### @res-bommasani-2021-foundation-models-fairness

Figure 24 separates intrinsic bias in the foundation model from the extrinsic harm users meet in adapted systems, and shows how one model's biases spread to every system built on it.

### @res-bommasani-2021-foundation-models-misuse

Foundation models make convincing harmful content cheaper to produce and to personalise, and they may also power its detection (Figure 25).

### @res-bommasani-2021-foundation-models-environment

Figure 26 frames deployment as a cost-benefit judgement including energy and carbon; the section asks developers to report energy use and choose efficient models.

### @res-bommasani-2021-foundation-models-legality

Under United States law: whether training on scraped data is allowed, who is liable for a model's outputs, and whether those outputs have legal protection.

### @res-bommasani-2021-foundation-models-economics

Foundation models could raise productivity by automating, augmenting or creating tasks; whether the gains are shared or concentrated depends on choices, not on the technology alone.

### @res-bommasani-2021-foundation-models-ethics-of-scale

Homogenization seen as a risk: the same model and its flaws reach many people at once, power concentrates in a few developers, and norms for release, auditing and choosing not to build are needed.

### @res-bommasani-2021-foundation-models-conclusion

One page: the report frames a paradigm at its start and calls for collaboration between disciplines and between academia and industry.
