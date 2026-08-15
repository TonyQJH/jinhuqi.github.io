---
permalink: /
title: "Jinhu Qi"
excerpt: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am a Ph.D. student in Computer Science and Engineering at **The Chinese University of Hong Kong**, advised by [Prof. Irwin King](https://www.cse.cuhk.edu.hk/irwin.king/). I also serve as Research Lead and Technical Director at AgentecFusion, where the same problems show up with production traffic attached.

I build the infrastructure that makes **long-context, long-horizon LLM agents** reliable. Most of my work sits on one pipeline:

> **context → structured IR → state → plan → executable verifier → repair**

Agents fail at both ends of it. They fail to turn noisy, fragmented, evolving context into a reliable structured state, and they fail to turn that state into a plan that is globally consistent and actually executable. My through-line is turning messy real-world scenarios into tasks that are **evaluable, verifiable, and trainable**.

## Three threads

**Context → structure.** [**CCA**](/portfolio/portfolio-cca/) (*Compile, Don't Memorize*) treats in-context learning as a **compilation** problem rather than a memory problem. It compiles raw context into a typed IR — rules, verbatim exact terms, workflow, output schema — then generates executable Python verifiers from that IR, drafts against the IR as an explicit checklist, and regenerates on flagged violations. This converts the diffuse question *"did I remember everything?"* into the mechanical check *"did my code verifier pass?"* On CL-bench (1,899 rubric-graded tasks, contexts to 247K characters) it reaches the best overall pass rate on **every** base model tested — Kimi K2.5 15.4→21.4, GLM-5 16.1→21.2, DeepSeek-V3.2 15.0→17.7 — with **no weight update**.

**State → plan, and proving it.** [**TREK**](/portfolio/portfolio-trek/) asks whether an agent can emit a single itinerary that is simultaneously constraint-correct, hallucination-free, spatio-temporally executable, budget-valid, and responsive to needs the traveller never stated. It ships 800 tasks over a 212,530-record synthetic knowledge base, a production-style RESTful tool sandbox, and a **fully deterministic evaluator with no LLM judge** — paired with a human-verified gold that provably scores 1.0, so every remaining gap belongs to the agent, not the scorer. Across 15 frontier agents the best full-plan rate is **46.2%**; the median is 6.6%.

**Verified tasks → training signal.** [**EviPath**](/portfolio/portfolio-evipath/) (KDD 2026, Oral) reverse-engineers executable agent trajectories from evidence instead of discovering them through sparse-reward exploration, producing a 265K-trajectory corpus on which an 8B model gains **+14.7 absolute EM** on multi-hop QA.

A fourth thread, [**HAAF**](/portfolio/portfolio-haaf/), asks the measurement question directly: whether isolated benchmark "islands" can estimate deployment-level trustworthiness at all.

## News

- **Aug 2026** — [TREK](https://arxiv.org/abs/2607.26977) released on arXiv, with dataset, tool sandbox, and evaluator [open-sourced](https://github.com/TonyQJH/TREK-A-Travel-Reasoning-and-Evaluation-Kit-for-LLM-Agents-in-Complex-Trip-Planning).
- **Aug 2026** — *From Evidence to Trajectory* presented as an **Oral** at KDD 2026, Jeju.
- **Aug 2026** — *Beyond Benchmark Islands* presented as an **Oral** at the KDD 2026 Workshop on Agent4IR.
- **Jul 2026** — *Geometric Collapse* accepted at **ICML 2026**.
- **Apr 2026** — *RECODE-H* accepted at **ICLR 2026**.
- **Apr 2026** — Our survey on trustworthy agentic AI appeared in *Academia AI and Applications*.
- **Aug 2025** — Started my Ph.D. at CUHK with Prof. Irwin King.

## Service

Reviewer for **ICML, ICLR, ACL, EMNLP, KDD, AAAI**.

## Contact

[jhqi25@cse.cuhk.edu.hk](mailto:jhqi25@cse.cuhk.edu.hk) · [qijinhu1218@gmail.com](mailto:qijinhu1218@gmail.com) · [CV](/cv/) · [Google Scholar](https://scholar.google.com/citations?user=chfNrdYAAAAJ&hl=en) · [GitHub](https://github.com/TonyQJH)

I am always glad to talk about long-context evaluation, planning harnesses, and where agent benchmarks quietly mislead us.
