---
title:          "LatticeMind: A Conflict-Aware Memory Primitive for Multi-Agent Systems"
date:           2026-8-8 00:01:00 +0800
selected:       true
pub:            "Conference on Empirical Methods in Natural Language Processing (EMNLP)"
pub_last:       ' <span class="badge badge-pill badge-publication badge-success">Main Conference</span>'
pub_date:       "2026"
venue:          "EMNLP 2026"
cover:          /assets/images/covers/latticemind.webp
abstract: >-
  Multi-agent LLM systems often fail not for lack of candidate answers, but because they have no persistent mechanism for deciding which incompatible claim should currently be trusted. Majority vote, debate, and judge-based selection choose an output without recording which claim wins, which is contested, or why a later update supersedes it. We present LatticeMind, a conflict-aware structured memory that handles contradiction at write time: it maintains explicit item status, applies cheap symbolic conflict checks, and invokes LLM reconciliation only for unresolved semantic cases. On a label-blind ConflictBank evaluation that removes source-name hints, LatticeMind reaches 0.97 accuracy versus 0.61 for the strongest aggregation baseline, and ablations show that removing the checker or the reconciler costs 12 to 14 points.
authors:
  - Heng Zhou*
  - Lian Zhang*
  - Yutao Fan*
  - Tiancheng He
  - Siki Chen
  - Hejia Geng
  - Philip Torr
  - Zhenfei Yin
links:
  Paper: https://arxiv.org/abs/2608.08236
---
