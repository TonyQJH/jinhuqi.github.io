---
layout: page
title: "Research Statement"
lede: "How can an agent keep track of changing facts, turn them into a plan and check that the plan will work?"
permalink: /research/
download: /files/Jinhu_Qi_Research_Statement.pdf
download_date: August 2026
description: "Research statement: context compilation, verifiable planning evaluation, and agent harness engineering for long-context LLM agents."
---

## The problem

Large language models are moving out of chat transcripts and into systems that must *act*: plan over long horizons, call tools, hold hundreds of thousands of characters of novel context, and return an artifact that actually executes. A deployed itinerary, a compliant report, a working migration — these are single objects that must be right along many axes **at once**.

Today's models are good at each axis separately and unreliable at all of them jointly. Two failure modes dominate, and they sit at opposite ends of the same pipeline.

**They fail to build state.** Given noisy, fragmented, temporally evolving context — a group chat, a personal archive, a pile of specification documents — models *read* the information without reliably organizing, reconciling, and integrating it into a structured representation they can then act on. On benchmarks that grade against every detail of the provided context, strong open-weight models pass only 12–16% of tasks. A single overlooked rule fails the whole response.

**They fail to make state executable.** Even when each individual constraint is understood, models struggle to satisfy interacting constraints jointly while keeping global state consistent — and they lack any mechanism for *mechanically* verifying, updating, and repairing their own intermediate decisions. A plan that looks reasonable and a plan that is executable are different objects, and current evaluation rarely distinguishes them.

## Three challenges

I find it useful to name these precisely, because they call for different instruments.

**Challenge 1 — Context-to-State.** Transform noisy, fragmented, temporally evolving context into a reliable structured representation. The hard part is not memory capacity; it is *organization, interpretation, and integration* under contradiction and weak structure.

**Challenge 2 — State-to-Plan.** Jointly satisfy interacting constraints while maintaining global state consistency. The hard part is not generation fluency; it is combinatorial consistency.

**Challenge 3 — Plan-to-Verification.** Mechanically check, update, and repair intermediate decisions. The hard part is that self-assessment is not verification: a model asked whether it satisfied every rule is a poor judge of whether it did.

## A unifying formulation

These are not three research programmes. They are three segments of one pipeline:

> **context → structured IR → state → plan → executable verifier → repair**

The claim I want to test is that a single mechanism — compiling messy context into an explicit, typed intermediate representation, then maintaining and checking that representation with executable verifiers — improves both ends at once, rather than requiring a separate method for each. If the compilation step is what carries the benefit, it should transfer from *understanding* tasks to *planning* tasks, because both need the same thing: constraints made explicit enough for a machine to check.

There is preliminary evidence for exactly that, described below.

## Context and memory
{: #context }

Suppose a user changes a coffee recipe from six ounces of water to five. The question “What ratio did I use **before** the change?” and its opposite retrieve the same two messages. Can a reranker actually tell which one the question asks for? In our [study of conflicting memories]({{ '/publication/2026-12-18-memory' | relative_url }}), we swap the dates while holding the words fixed. We find that delivering relevant evidence and choosing the right version of a fact are different skills. Sometimes showing the reader **both reports** works better than trusting the top result.

In [QERA]({{ '/publication/2026-10-26-qera' | relative_url }}), we tackle another problem with long conversations: the latest request rarely contains the entire specification. Asking targeted questions about the history before drafting an answer raised the average task success rate from **14.6% to 21.0%** across four models on CL-bench Life.

**Context compilation works, and the compilation step is what carries it.** In [CCA]({{ '/portfolio/portfolio-cca/' | relative_url }}) I treat in-context learning as a compilation problem: a compiler extracts a typed JSON IR from raw context (rules grouped by polarity, verbatim exact terms, workflow, output schema); a code generator emits executable Python verifiers from that IR; a reasoner drafts against the IR as an explicit checklist; and a correction stage regenerates on flagged violations. This converts the diffuse question *"did I remember everything?"* into the mechanical check *"did my code verifier pass?"*

Around a **frozen** model, on CL-bench (1,899 rubric-graded tasks, four domains, contexts up to 247K characters), this achieves the best overall pass rate on every base model tested — Kimi K2.5 15.4→21.4, GLM-5 16.1→21.2, DeepSeek-V3.2 15.0→17.7, all significant under a paired McNemar test — while spending roughly a fifth of the tokens of multi-agent self-play skill libraries.

The result I care about most is the ablation. Across seven controlled feature removals, **injecting the typed IR as an explicit checklist is the load-bearing component** (−3.07 pp when removed), roughly 2.5× the contribution of the correction loop. The gain arrives *before any verifier code runs*. That is what makes me believe the mechanism generalizes: it is not a trick about code execution, it is about making structure explicit.

## Planning under constraints
{: #planning }

**Planning needs evaluation that can certify, not estimate.** In [TREK]({{ '/portfolio/portfolio-trek/' | relative_url }}) I argue that the bottleneck in constrained planning is measurement itself. No soft rubric or LLM judge can *certify* that a returned plan is executable end to end; such scores are neither reproducible nor auditable. So I built the opposite: 800 tasks over a synthetic, internally consistent 212,530-record knowledge base where feasibility labels are correct *by construction*; a production-style RESTful tool sandbox with strict parameter validation and structured errors; and a fully deterministic, rule-based evaluator over nine constraint dimensions that is bit-reproducible on re-run. A 15-annotator human-verified gold scores a perfect 1.0 on all 800 tasks, so the ceiling is provably reachable and every remaining gap is attributable to the agent.

Two findings shape my agenda. Across 15 frontier agents the best full-plan rate is 46.2%, the median 6.6%. And the dominant failure — satisfying needs the user never stated — **rises with capability**: the strongest model clears every other dimension above 86.7% while still failing implicit needs on 53.7% of applicable tasks. Inferring and using unstated information is not a low-hanging fruit that scale removes; it is the frontier problem that scale exposes.

## Verification and learning
{: #verification }

**Verified tasks are training data.** In [EviPath]({{ '/portfolio/portfolio-evipath/' | relative_url }}) (KDD 2026, Oral) we work backwards from supporting evidence to reconstruct a sequence of actions an agent can execute. This gives small models examples to learn from even when they rarely discover a correct sequence on their own. Training on 265,000 such trajectories improved an 8B model’s exact match score by **14.7 percentage points** on multi-hop question answering.

**The failure modes are real, not academic.** As Research Lead at AgentecFusion I harden a production trip-planning agent against exactly these problems: three-layer defences against fabricated flights, chain-integrity validation asserting that outbound legs reach the destination and return legs the origin, structured error contracts so the agent surfaces typed failures rather than inventing results, and per-request trace correlation across 23 instrumented stages. TREK's evaluation dimensions were not derived from the literature. They came from production incidents.

## Agenda

**Extend context compilation to socially grounded context.** The typed IR that works on documentation and business rules is not yet enough for group chat logs, personal profiles, and behavioural traces — context that is multi-speaker, contradictory, and time-ordered. I want the IR to model **speaker, recency, and belief conflict** as first-class fields, so that "who said this, when, and does it still hold" becomes checkable rather than implicit. This is the direct path from Challenge 1 into realistic long-context settings.

**Externalize constraints for planning.** If explicit structure is what carries the benefit on understanding tasks, the corresponding move for planning is to compile constraints out of the context into an explicit, solvable constraint set — so the planner works against a visible specification instead of holding it implicitly in a long prompt. The experiment I most want to run is the transfer test: whether *one* IR layer measurably improves both a context-understanding benchmark and a planning benchmark. A negative result there is informative and I would report it as such.

**Promote verifiers from scorers to inference-time components.** TREK's evaluator and CCA's generated checkers do the same kind of work at different times. I want one specification to serve three roles: grade a submission, supply a repair signal during inference, and emit a **verifiable reward** for reinforcement learning. That is the bridge from a training-free harness back into post-training — RLVR and rejection sampling both need exactly what a deterministic verifier produces.

**Long-term: agents that stay correct across sessions.** Once state is explicit and checkable, the interesting question becomes maintenance — tracking how information, commitments, and constraints change over weeks of interaction, including across multiple people. Group settings make every one of the three challenges harder, which is why I regard them as the right stress test rather than a separate topic.

## How I work

A few commitments that show up in every project:

**Determinism before scale.** I would rather have 800 tasks whose scores are bit-reproducible against a provably attainable ceiling than 100,000 whose scores drift with the judge. You cannot trust a number unless the scorer is exact.

**Localize the mechanism.** Reporting that a method works is half the job; controlled ablation showing *which component* works is the half that transfers. CCA's seven-feature ablation is why I trust the compilation hypothesis enough to build on it.

**Report negative results.** LLM-based data augmentation largely fails to improve stance detection on COVID-19 misinformation, and we published that. CCA's benefit degrades on a 3B-activation model, and that boundary is in the paper. Scope limitations belong in the work, not in a footnote someone else discovers.

**Build the harness yourself.** Data construction, tool sandbox, evaluator, multi-vendor runs, failure analysis — owning the whole loop is what makes the analysis trustworthy, and it is the part that most reliably turns into infrastructure other people can use.
