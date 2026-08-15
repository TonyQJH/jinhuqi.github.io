---
layout: home
permalink: /
title: "Jinhu Qi"
description: "Ph.D. student at CUHK working on long-context LLM agents, verifiable planning evaluation, and agent harness engineering."
redirect_from:
  - /about/
  - /about.html
---

<div class="hero">
  <div>
    <h1>Jinhu Qi</h1>
    <p class="role">
      Ph.D. student in Computer Science and Engineering, The Chinese University of Hong Kong<br>
      Advised by <a href="https://www.cse.cuhk.edu.hk/irwin.king/">Prof. Irwin King</a>
    </p>
  </div>
  <img class="hero-photo" src="{{ site.baseurl }}/images/jinhuqi.png" alt="Jinhu Qi">
</div>

<ul class="links-row">
  <li><a href="mailto:jhqi25@cse.cuhk.edu.hk">Email</a></li>
  <li><a href="{{ site.author.googlescholar }}">Google Scholar</a></li>
  <li><a href="https://github.com/TonyQJH">GitHub</a></li>
  <li><a href="https://www.linkedin.com/in/jinhu-qi/">LinkedIn</a></li>
  <li><a href="{{ '/cv/' | relative_url }}">CV</a></li>
</ul>

<div class="prose" markdown="1">

I build the infrastructure that makes **long-context, long-horizon LLM agents** reliable. Almost everything I work on sits somewhere on one pipeline:

</div>

<div class="pipeline">
  <div class="step on">Context</div><div class="sep">→</div>
  <div class="step on">Structured IR</div><div class="sep">→</div>
  <div class="step on">State</div><div class="sep">→</div>
  <div class="step">Plan</div><div class="sep">→</div>
  <div class="step">Verifier</div><div class="sep">→</div>
  <div class="step">Repair</div>
</div>

<div class="prose" markdown="1">

Agents break at both ends of it. They fail to turn noisy, fragmented, evolving context into a reliable structured state; and they fail to turn that state into a plan that is globally consistent and actually executable. The through-line of my work is making messy real-world scenarios **evaluable, verifiable, and trainable** — see the [research statement]({{ '/research/' | relative_url }}) for where I think this goes next.

</div>

## Three threads

<div class="threads">

  <article class="thread">
    <div class="thread-tag">Context → structure</div>
    <h3><a href="{{ '/portfolio/portfolio-cca/' | relative_url }}">CCA — Compile, Don't Memorize</a></h3>
    <p>Treats in-context learning as a <strong>compilation</strong> problem rather than a memory problem: raw context is compiled into a typed IR, executable Python verifiers are generated from that IR, and the draft is checked mechanically instead of by self-assessment. It converts <em>"did I remember everything?"</em> into <em>"did my code verifier pass?"</em></p>
    <p>On CL-bench — 1,899 rubric-graded tasks, contexts to 247K characters — it reaches the best overall pass rate on <strong>every</strong> base model tested, with <strong>no weight update</strong>: Kimi K2.5 15.4→21.4, GLM-5 16.1→21.2, DeepSeek-V3.2 15.0→17.7.</p>
  </article>

  <article class="thread">
    <div class="thread-tag">State → plan, and proving it</div>
    <h3><a href="{{ '/portfolio/portfolio-trek/' | relative_url }}">TREK — a deterministic planning harness</a></h3>
    <p>Asks whether an agent can emit a single itinerary that is simultaneously constraint-correct, hallucination-free, spatio-temporally executable, budget-valid, and responsive to needs the traveller never stated.</p>
    <p>800 tasks over a 212,530-record synthetic knowledge base, a production-style RESTful tool sandbox, and a <strong>fully deterministic evaluator with no LLM judge</strong> — paired with a human-verified gold that provably scores 1.0, so every remaining gap belongs to the agent rather than the scorer. Across 15 frontier agents the best full-plan rate is <strong>46.2%</strong>; the median is 6.6%.</p>
  </article>

  <article class="thread">
    <div class="thread-tag">Verified tasks → training signal</div>
    <h3><a href="{{ '/portfolio/portfolio-evipath/' | relative_url }}">EviPath — trajectories from evidence</a></h3>
    <p>Reverse-engineers executable agent trajectories from evidence instead of discovering them through sparse-reward exploration, which cold-starts badly on small models. 265K trajectories; an 8B model gains <strong>+14.7 absolute EM</strong> on multi-hop QA. KDD 2026, Oral.</p>
  </article>

</div>

## News

<ul class="news">
  <li><span class="when">Aug 2026</span><span><a href="https://arxiv.org/abs/2607.26977">TREK</a> released on arXiv, with dataset, tool sandbox, and evaluator <a href="https://github.com/TonyQJH/TREK-A-Travel-Reasoning-and-Evaluation-Kit-for-LLM-Agents-in-Complex-Trip-Planning">open-sourced</a>.</span></li>
  <li><span class="when">Aug 2026</span><span><em>From Evidence to Trajectory</em> presented as an <strong>Oral</strong> at KDD 2026, Jeju.</span></li>
  <li><span class="when">Aug 2026</span><span><em>Beyond Benchmark Islands</em> presented as an <strong>Oral</strong> at the KDD 2026 Workshop on Agent4IR.</span></li>
  <li><span class="when">Jul 2026</span><span><em>Geometric Collapse</em> accepted at <strong>ICML 2026</strong>.</span></li>
  <li><span class="when">Apr 2026</span><span><em>RECODE-H</em> accepted at <strong>ICLR 2026</strong>.</span></li>
  <li><span class="when">Apr 2026</span><span>Our survey on trustworthy agentic AI appeared in <em>Academia AI and Applications</em>.</span></li>
  <li><span class="when">Mar 2026</span><span>Joined AgentecFusion as Research Lead and Technical Director.</span></li>
  <li><span class="when">Aug 2025</span><span>Started my Ph.D. at CUHK with Prof. Irwin King.</span></li>
</ul>

<div class="prose" markdown="1">

## Service

Reviewer for **ICML, ICLR, ACL, EMNLP, KDD, AAAI**.

## Contact

<a href="mailto:jhqi25@cse.cuhk.edu.hk">jhqi25@cse.cuhk.edu.hk</a> · <a href="mailto:qijinhu1218@gmail.com">qijinhu1218@gmail.com</a>

I am always glad to talk about long-context evaluation, planning harnesses, and where agent benchmarks quietly mislead us.

</div>
