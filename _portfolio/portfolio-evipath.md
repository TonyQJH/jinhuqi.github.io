---
title: "EviPath: Synthesizing Agent Trajectories Backwards from Evidence"
collection: portfolio
date: 2026-05-01
featured: true
summary: "Reverse-engineers executable agent trajectories from evidence instead of discovering them by sparse-reward exploration. 265K trajectories; an 8B model gains +14.7 absolute EM on multi-hop QA."
tags:
  - "Agentic post-training"
  - "Data synthesis"
  - "Second author"
---

![EviPath: Synthesizing Agent Trajectories Backwards from Evidence]({{ site.baseurl }}/images/evipath_pipeline.png)

**Agentic post-training data · KDD 2026 (Oral)** — [paper](https://arxiv.org/abs/2509.23071) · [code](https://github.com/RaynorLEE/EviPath)

RAG agent development is bottlenecked by the absence of executable ground-truth agent–environment interaction trajectories. Existing multi-hop QA datasets provide questions, answers, and supporting facts, but no stepwise supervision for retriever invocation, dynamic planning, or decision-making.

### Why RL alone does not close the gap

Outcome reward signals are sparse and delayed, making credit assignment to individual actions difficult. Online RL is sample-inefficient and requires repeated sampling of multiple trajectories per query, wasting budget on failed attempts merely to reduce variance. Most critically, RL's effectiveness depends on the base model's intrinsic reasoning capability — creating a severe **cold-start problem** for smaller models (1B–3B). Without sufficient prior knowledge, they typically fail to discover *any* action sequence leading to positive reward, rendering trajectory exploration ineffective.

Existing data-synthesis approaches sidestep RL but produce static, post-hoc Chain-of-Thought rationales over curated evidence — they do not model the agent–environment interaction that open-domain question answering actually requires.

### Inverting the search direction

EviPath formulates reasoning-path synthesis as an **abductive reasoning** problem. Abduction infers a plausible explanatory hypothesis from which observations can be derived. Here the question–answer pair is the *observation* and the supporting evidence the *premise*: we reverse-engineer the reasoning trajectory rather than demanding the model discover it from scratch. This bypasses the cold-start problem by deriving the process from the result.

Three stages, aligned to a planner–executor architecture:

1. **Abductive Subtask Planning** — analyses the ground-truth answer and the dependencies between evidence pieces to reverse-engineer a latent reasoning graph, linearized into a concrete sequence of sub-questions that serves as an explicit supervision signal. Iterative exploration then unfolds the planner's trajectory as alternating *think* and *action* steps.
2. **Faithful Sub-question Answering** — grounds each sub-question in a proxy environment constructed from the supporting facts, deriving intermediate answers and reasoning thoughts that stay faithful to the evidence.
3. **Conversational Fine-Tuning** — packages complete trajectories into a user–assistant dialogue format for supervised fine-tuning.

### Outcome

The resulting **265K golden reasoning trajectory** corpus is designed to teach high-level planning, retriever utilization, and context-aware reasoning. An **8B-parameter** model trained on it consistently outperforms state-of-the-art baselines, achieving a **+14.7 absolute Exact Match gain** on open-domain question answering across three widely used multi-hop QA benchmarks — evidence that careful synthetic data construction is a viable substitute for complex prompt engineering and expensive online RL.

*My contribution:* experiment deployment and analysis, method framing with the first author, all paper figures, and code-feasibility review.
