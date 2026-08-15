---
title: "Towards Trustworthy Agentic AI: A Comprehensive Survey of Safety, Robustness, Privacy, and System Security"
collection: publications
category: manuscripts
permalink: /publication/2026-04-29-trustworthy-agentic-survey
excerpt: 'A workflow-lens survey mapping where agentic failures arise across Perceive → Plan → Act → Reflect → Learn, and which mitigations intervene where.'
date: 2026-04-29
venue: 'Academia AI and Applications, 2(2)'
paperurl: 'https://doi.org/10.20935/AcadAI8260'
citation: '<b>Jinhu Qi</b>, Muzhi Li, Jiahong Liu, Yuqin Shu, Dianzhi Yu, Shicheng Ma, Wenqian Cui, Yiyang Zhao, Yiyi Chen, Ruoxi Jiang, Irwin King, Zenglin Xu. (2026). "Towards Trustworthy Agentic AI: A Comprehensive Survey of Safety, Robustness, Privacy, and System Security." <i>Academia AI and Applications</i>, 2(2).'
authors: "**Jinhu Qi**, Muzhi Li, Jiahong Liu, Yuqin Shu, Dianzhi Yu, Shicheng Ma, Wenqian Cui, Yiyang Zhao, Yiyi Chen, Ruoxi Jiang, Irwin King, Zenglin Xu"
venue_short: "Academia AI & Applications"
doi: "https://doi.org/10.20935/AcadAI8260"
---

Agentic AI systems — LLMs augmented with planning, tool use, memory, and long-horizon interaction — execute complex tasks autonomously, and their multi-step trajectories introduce failure modes that single-turn safety evaluation does not capture. A minor early error can cascade into high-impact actions, and tool interaction expands the attack surface to prompt injection, tool misuse, and data exfiltration.

This survey focuses on two dimensions critical for high-risk deployment: **Safety and Robustness**, and **Privacy and System Security**. For each, we adopt an agent-workflow lens — *Perceive → Plan → Act → Reflect → Learn* — to pinpoint where risks arise and where mitigations intervene, then consolidate evaluation into a unified metrics-and-benchmarks hub that emphasises both outcome and **process** signals (constraint violations, trace completeness, adversarial success rates) and offers scenario-to-metric guidance for release gating.

We close with open challenges — self-evolving agents, runtime monitoring and verification, privacy-preserving personalization, the trust–utility trade-off — and a case study of real-world security failures in open-source agentic systems.

*My contribution:* project coordination, structuring and integrating contributions across sections, literature search, all figures, and final integration.
