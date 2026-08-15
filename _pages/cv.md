---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

[**Download the full CV (PDF)**]({{ base_path }}/files/Jinhu_Qi_CV.pdf)

Education
======
* **Ph.D. in Computer Science and Engineering**, The Chinese University of Hong Kong, Aug. 2025 – Jun. 2029 (expected)
  * Advisor: Prof. Irwin King
* **M.S. in Analytics**, University of Southern California, 2023
* **B.S. in Computer and Information Science** (Minor in Korean), University of Oregon, 2021

Research focus
======
I build the infrastructure that makes long-context, long-horizon LLM agents reliable, organized around one pipeline: **context → structured IR → state → plan → executable verifier → repair**. The through-line is turning messy real-world scenarios into tasks that are **evaluable, verifiable, and trainable**.

Experience
======
* **Research Lead & Technical Director**, AgentecFusion Limited, Hong Kong SAR — *Mar. 2026 – Present*
  * Direct the agent-systems stack end to end: a production trip-planning agent and multi-model AIGC pipelines.
  * Hardened the planning agent against hallucinated itineraries — a three-layer defence against fabricated flights, plus chain-integrity validation asserting that outbound legs reach the destination and return legs the origin.
  * Made plan parsing schema-tolerant and enforced structured error contracts, so the agent surfaces typed failures instead of fabricating results.
  * Built end-to-end observability: traces across 23 instrumented stages with per-request `call_id` correlation, and fixed silent log loss that had made production failures unreproducible.

* **Ph.D. Researcher**, MISC Lab, The Chinese University of Hong Kong — *Aug. 2025 – Present*
  * Own the full loop on my projects: task and data construction, tool sandbox, deterministic evaluators, multi-vendor agent runs, and failure analysis.

* **Research Assistant**, YiSa Lab, Sichuan University Jin Cheng College — *May 2024 – May 2025*
  * Raised structured information-extraction accuracy from 0.47 to 0.98 by post-training open-weight LLMs (7B–32B) with SFT followed by ORPO, using LLaMA-Factory on an 8-GPU cluster.
  * Built and compared vector- and graph-based retrieval pipelines to suppress hallucination, measuring grounding rather than fluency.

* **Research Assistant**, HUMANS Lab, University of Southern California — *Aug. 2023 – Jan. 2025*
  * Showed that LLM-generated data augmentation largely fails to improve stance detection on COVID-19 misinformation — a negative result published at TheWebConf 2025.

* **Data Scientist, ML Intern**, DerbySoft Ltd. — *Jun. 2023 – Dec. 2023*
* **Data Analyst** (part-time), LY-USA Travel Inc. — *Mar. 2024 – May 2025*
* **Software Engineer Intern**, Tongcheng International Travel Service Co. Ltd. — *Jul. 2018 – Aug. 2018*

Skills
======
* **Post-training**: LLaMA-Factory (SFT up to 32B on 8-GPU nodes), ORPO, DPO, LoRA/QLoRA, trajectory-data synthesis; PyTorch, Hugging Face Transformers / PEFT
* **Serving & evaluation**: vLLM; AWS Bedrock multi-vendor evaluation (15 agents / 10 vendors under one harness); deterministic rule-based evaluators, LLM-as-judge protocols, paired-bootstrap and McNemar significance testing
* **Agent harness**: RESTful tool sandboxes, function calling, structured error contracts, schema-tolerant plan parsing, executable verifiers, trace and `call_id` observability (structlog), multi-model routing; Agno, LangChain
* **Retrieval**: vector and graph retrieval (FAISS, ChromaDB, GraphRAG), semantic search endpoints
* **Languages & infrastructure**: Python, C++, SQL, R, Bash; Docker, Git, CUDA, Linux; university HPC (8×GPU), multi-GPU RTX 4090 instances, AWS

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
  
Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Service
======
* Reviewer: **ICML, ICLR, ACL, EMNLP, KDD, AAAI**

Honors, awards & funding
======
* **AWS Research Award**, Amazon Web Services — 2025
* **CUHK Postgraduate Studentship** — 2025–2029
* Contributed to a successful **Hong Kong RGC General Research Fund (GRF)** proposal — 2026
* **Phi Beta Kappa Society Inductee**, University of Oregon — 2022
* **Dean's List**, University of Oregon — awarded 3 times
