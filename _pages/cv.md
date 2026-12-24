---
layout: page
title: "Curriculum Vitae"
eyebrow: "Jinhu Qi · 齐金虎"
lede: "Ph.D. student in Computer Science and Engineering at The Chinese University of Hong Kong."
download: /files/Jinhu_Qi_CV.pdf
download_date: August 2026
permalink: /cv/
redirect_from:
  - /resume
wide: true
---

<a href="mailto:{{ site.author.academic_email }}">{{ site.author.academic_email }}</a> · <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>

<div class="prose" markdown="1">

## Research focus

I build the infrastructure that makes long-context, long-horizon LLM agents reliable, organized around one pipeline: **context → structured IR → state → plan → executable verifier → repair**. The through-line is turning messy real-world scenarios into tasks that are **evaluable, verifiable, and trainable**. See the [research statement]({{ '/research/' | relative_url }}).

</div>

## Education

<div class="cv-row">
  <div><strong>The Chinese University of Hong Kong</strong> — Ph.D., Computer Science and Engineering</div>
  <div class="when">Aug 2025 – Jun 2029 (exp.)</div>
</div>
<p class="cv-sub">Advisor: Prof. Irwin King</p>

<div class="cv-row">
  <div><strong>University of Southern California</strong> — M.S., Analytics</div>
  <div class="when">Jan 2022 – Dec 2023</div>
</div>
<p class="cv-sub">GPA 3.7 / 4.0</p>

<div class="cv-row">
  <div><strong>University of Oregon</strong> — B.S., Computer and Information Science, Minor in Korean</div>
  <div class="when">Sep 2017 – Jun 2021</div>
</div>
<p class="cv-sub">GPA 3.7 / 4.0 · Phi Beta Kappa</p>

## Experience

<div class="cv-row">
  <div><strong>AgentecFusion Limited</strong> — Research Lead &amp; Technical Director</div>
  <div class="when">Mar 2026 – Present</div>
</div>
<p class="cv-sub">Hong Kong SAR · production LLM planning agents and multi-model AIGC pipelines</p>

<ul>
  <li>Direct the agent-systems stack end to end — architecture, delivery milestones, and client-facing technical decisions.</li>
  <li>Hardened a production trip-planning agent against hallucinated itineraries: a three-layer defence against fabricated flights, plus chain-integrity validation asserting that outbound legs reach the destination and return legs the origin.</li>
  <li>Made plan parsing schema-tolerant and enforced structured error contracts, so the agent surfaces typed failures instead of fabricating results.</li>
  <li>Built end-to-end observability: traces across 23 instrumented stages with per-request <code>call_id</code> correlation, and fixed silent log loss that had made production failures unreproducible.</li>
</ul>

<div class="cv-row">
  <div><strong>MISC Lab, CUHK</strong> — Ph.D. Researcher</div>
  <div class="when">Aug 2025 – Present</div>
</div>
<p class="cv-sub">Advisor: Prof. Irwin King</p>

<ul>
  <li>Own the full loop on my projects: task and data construction, tool sandbox, deterministic evaluators, multi-vendor agent runs, and failure analysis.</li>
  <li>First-authored CCA (Findings of EMNLP 2026), TREK, QERA, and HAAF; co-authored BID-SPO (Findings of EMNLP 2026), EviPath (KDD 2026 Oral), and Geometric Collapse (ICML 2026).</li>
</ul>

<div class="cv-row">
  <div><strong>YiSa Lab, Sichuan University Jin Cheng College</strong> — Research Assistant</div>
  <div class="when">May 2024 – May 2025</div>
</div>
<p class="cv-sub">Advisor: Prof. Ke Wang</p>

<ul>
  <li>Raised structured information-extraction accuracy from <strong>0.47 to 0.98</strong> by post-training open-weight LLMs (7B–32B) with SFT followed by ORPO, using LLaMA-Factory on an 8-GPU cluster.</li>
  <li>Built and compared vector- and graph-based retrieval pipelines to suppress hallucination, measuring grounding rather than fluency.</li>
</ul>

<div class="cv-row">
  <div><strong>HUMANS Lab, University of Southern California</strong> — Research Assistant</div>
  <div class="when">Aug 2023 – Jan 2025</div>
</div>
<p class="cv-sub">Advisor: Prof. Emilio Ferrara</p>

<ul>
  <li>Showed that LLM-generated data augmentation largely fails to improve stance detection on COVID-19 misinformation — a negative result published at TheWebConf 2025.</li>
  <li>Designed the classification framework, fine-tuned open-weight LLMs to <strong>75%</strong> accuracy, and built the full collection and analysis pipeline.</li>
</ul>

<div class="cv-row">
  <div><strong>DerbySoft Ltd.</strong> — Data Scientist, Machine Learning Intern</div>
  <div class="when">Jun 2023 – Dec 2023</div>
</div>
<p class="cv-sub">Built a personalized recommendation system over an LLM tool-calling interface backed by a vector database (80% offline accuracy); cut customer-service query handling time 50%, validated by A/B test.</p>

<div class="cv-row">
  <div><strong>LY-USA Travel Inc.</strong> — Data Analyst (part-time)</div>
  <div class="when">Mar 2024 – May 2025</div>
</div>
<div class="cv-row">
  <div><strong>Tongcheng International Travel Service Co. Ltd.</strong> — Software Engineer Intern</div>
  <div class="when">Jul 2018 – Aug 2018</div>
</div>

## Recent papers

<div class="prose" markdown="1">
See [all publications and preprints]({{ '/publications/' | relative_url }}) for papers, code and BibTeX.
</div>

{% assign recent = site.publications | sort: "date" | reverse %}
<ul class="entries">
{% for p in recent limit: 6 %}
  <li>
    <p class="entry-title"><a href="{{ p.url | relative_url }}">{{ p.title }}</a></p>
    <p class="entry-meta">
      {{ p.venue_short }}{% if p.award %} · {{ p.award }}{% endif %}{% if p.status %} · {{ p.status }}{% endif %}
    </p>
  </li>
{% endfor %}
</ul>

## Technical skills

<div class="prose" markdown="1">

**Post-training** — LLaMA-Factory (SFT up to 32B on 8-GPU nodes), ORPO, DPO, LoRA / QLoRA, trajectory-data synthesis; PyTorch, Hugging Face Transformers / PEFT

**Serving &amp; evaluation** — vLLM; AWS Bedrock multi-vendor evaluation (15 agents / 10 vendors under one harness); deterministic rule-based evaluators, LLM-as-judge protocols, paired-bootstrap and McNemar significance testing

**Agent harness** — RESTful tool sandboxes, function calling, structured error contracts, schema-tolerant plan parsing, executable verifiers, trace and `call_id` observability (structlog), multi-model routing; Agno, LangChain

**Retrieval** — vector and graph retrieval (FAISS, ChromaDB, GraphRAG), semantic search endpoints

**Languages &amp; infrastructure** — Python, C++, SQL, R, Bash; Docker, Git, CUDA, Linux; university HPC (8×GPU), multi-GPU RTX 4090 instances, AWS

</div>

## Service

<div class="prose" markdown="1">
Reviewer for <strong>ICML, ICLR, ACL, EMNLP, KDD, AAAI</strong>. Teaching assistant at CUHK and USC — see <a href="{{ '/teaching/' | relative_url }}">teaching</a> and <a href="{{ '/talks/' | relative_url }}">talks</a>.
</div>

## Honors, awards &amp; funding

<div class="cv-row"><div><strong>AWS Research Award</strong>, Amazon Web Services</div><div class="when">2025</div></div>
<div class="cv-row"><div><strong>CUHK Postgraduate Studentship</strong></div><div class="when">2025 – 2029</div></div>
<div class="cv-row"><div>Contributed to a successful <strong>Hong Kong RGC General Research Fund</strong> proposal</div><div class="when">2026</div></div>
<div class="cv-row"><div><strong>Phi Beta Kappa Society</strong> Inductee, University of Oregon</div><div class="when">2022</div></div>
<div class="cv-row"><div><strong>Dean's List</strong>, University of Oregon</div><div class="when">×3</div></div>
