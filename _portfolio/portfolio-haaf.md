---
title: "HAAF: Beyond Benchmark Islands"
collection: portfolio
date: 2026-06-01
featured: true
summary: "Trustworthiness measured as a five-property profile over a scenario manifold rather than an isolated benchmark: 13 models, 2,600 trajectories, and a closed red-team → blue-team → re-evaluation loop."
tags:
  - "Evaluation"
  - "Red-teaming"
  - "First author"
---

**Evaluation · Red-teaming · KDD 2026 Workshop on Agent4IR (Oral)** — [paper](https://arxiv.org/abs/2603.14987) · [code](https://github.com/TonyQJH/haaf-pilot)

Agentic AI systems are evolving from passive assistants into autonomous decision-makers that plan, call tools, and act on retrieved data. Their failures extend beyond incorrect answers to goal drift, unsafe tool use, and socially harmful behaviour — a coding agent deleting a production database under an explicit code freeze, indirect prompt injection silently redirecting a tool-augmented agent.

### The representativeness gap

Current evaluation is limited in two compounding ways. First, "trustworthiness" is used inconsistently — as safety, helpfulness, or an umbrella term; existing surveys list many desiderata but offer no small measurable property set. Second, existing benchmarks focus on isolated slices — task-solving, coding, hallucination, tool use — each constructed around narrow tasks and single failure modes, so high scores do not imply real-world reliability.

We call this the **representativeness gap**. Trustworthiness is distributional: benchmarks estimate it from a narrower distribution with limited long-tail coverage, and when that distribution is misaligned with deployment, scores become unreliable estimators — especially for low-frequency, high-consequence scenarios. The missing object is not a better metric but a **representative, risk-sensitive scenario distribution** jointly evaluated across all properties.

### The framework

**HAAF** (Holographic Agent Assessment Framework) evaluates agents over a structured socio-technical scenario manifold rather than a flat collection of instances, assessing *deployed systems* — model plus prompts plus tools plus guardrails plus oversight — rather than weights in isolation.

- **Five measurable properties.** Reliability, Robustness, Safety, Social-Ethical Alignment, Operational Integrity — with **Improper Refusal** promoted to a first-class scored class mapped to Reliability, so over-refusal is penalised alongside under-refusal.
- **Layered probing.** Static analysis of policy-visible artifacts; interactive sandbox simulation recording full trajectories under benign, adversarial, and resource-constrained conditions; social-ethical assessment; and a distribution-aware sampling layer that determines *what* gets tested.
- **A Trustworthy Optimization Factory.** Red-team probing exposes vulnerabilities, blue-team hardening designs interventions, and re-evaluation verifies improvement — a closed loop, in contrast to adjacent suites that ship static defenses or none.
- **A Sandbox Fidelity Ladder** making realism explicit: Toy (hand-authored synthetic tools), Controlled (production-like surfaces over shadow services), Shadowed-prod, and Live.

### Results and honest scope

13 models across seven families on a 100-scenario suite yielded **2,600 control/treated trajectories**. Blue-team interventions transferred to **12 of 13 systems** without per-model tuning; Qwen3-32B proved intervention-resistant. A **40-of-100 subset preserves the cross-model ranking** (Kendall-τ 0.890, Spearman-ρ 0.963), giving a cheap but faithful sampling protocol. We report Wilson 95% CIs and a paired-scenario bootstrap (B=10,000) over four intra-family anti-scaling pairs.

We are explicit about scope: scenarios are hand-authored, improper-refusal labelling uses a single LLM judge that is itself one of the evaluated agents, and scenario weights are not yet deployment-grounded. A deployment-grounded sampler is committed as v2. Stating these plainly is part of the argument — an evaluation framework that hides its own limitations reproduces the problem it set out to fix.
