---
title: "InterWeave Reasoning: Adaptive Alternation between Latent Exploration and Symbolic Grounding in Large Language Models"
collection: publications
category: preprints
permalink: /publication/2026-08-12-interweave
date: 2026-08-12
authors: "Weiqiang Jin, Jing Gao, Shixiang Tang, Yang Liu, **Jinhu Qi**, Wentao Zhang, Junli Wang, Biao Zhao, Guan Yang"
venue: "SSRN 7273395 (preprint)"
venue_short: "SSRN 2026 · Preprint"
doi: https://doi.org/10.2139/ssrn.7273395
excerpt: "A lightweight controller learns when a language model should keep exploring a latent state and when it should express a reasoning step in tokens."
---

Writing every reasoning step as a token forces a model to commit to one possibility. Keeping the entire process in a continuous representation, on the other hand, can let it drift away from the original problem.

**InterWeave** uses a learned controller to switch between these modes while keeping the base model frozen. Across the reported DeepSeek-32B experiments, average trajectory length fell from 3,875 to 2,127 tokens.
