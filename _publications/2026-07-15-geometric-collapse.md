---
title: "Geometric Collapse: When Vision Models Fail to Verify Physical Causality"
collection: publications
category: conferences
selected: 4
art: geometric.svg
permalink: /publication/2026-07-15-geometric-collapse
excerpt: 'Scaling and self-supervision improve dense-prediction accuracy without producing reliable inference-time physical verification.'
date: 2026-07-15
venue: 'International Conference on Machine Learning (ICML 2026)'
paperurl: 'https://icml.cc/virtual/2026/poster/63395'
citation: 'Wentao Zhang, <b>Jinhu Qi</b>, Weiqiang Jin, Yifei Zhang, Chan-Tong Lam, Irwin King. (2026). "Geometric Collapse: When Vision Models Fail to Verify Physical Causality." <i>ICML 2026</i>.'
authors: "Wentao Zhang, **Jinhu Qi**, Weiqiang Jin, Yifei Zhang, Chan-Tong Lam, Irwin King"
venue_short: "ICML 2026"
arxiv: "https://arxiv.org/abs/2607.06871"
---

When a visually salient cue conflicts with basic physical structure, does a dense predictor reject the cue or fold it into its geometric prediction?

We introduce **Scrambled Edges**, a controlled counterfactual that injects edge-like cues which remain visually salient but violate surface continuity, illumination coherence, and occlusion ordering. Energy-matched and structure-matched controls isolate the effect of physically *unsupported* edge evidence from generic high-frequency content.

Across CNN / ViT / SSL depth predictors on NYU Depth v2 and KITTI, Scrambled Edges induce up to **3.2× larger deviation** from clean predictions than energy-matched noise. The resulting *Geometric Collapse* propagates globally: even with oracle knowledge of the corrupted region, output-level repair recovers only **47%**, leaving substantial error outside the mask. Models that are stable under frequency-matched noise still collapse under unsupported edges — noise robustness does not imply edge robustness.

The finding is a negative-emergence result: scaling and pretraining alone do not yield reliable inference-time physical verification, motivating explicit plausibility scoring and selective cue integration.

*My contribution:* experiment deployment and analysis, method framing with the first author, all paper figures, and code-feasibility review.
