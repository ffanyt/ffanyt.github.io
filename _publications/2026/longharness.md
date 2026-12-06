---
title:          "LongHarness: Advancing Agentic Reasoning over 100M-Token Corpora via Stateful Evidence Management"
date:           2026-10-9 00:01:00 +0800
selected:       false
pub:            "preprint"
pub_last:       ' <span class="badge badge-pill badge-publication badge-secondary">Preprint</span>'
pub_date:       "2026"
venue:          "Preprint"
cover:          /assets/images/covers/longharness.webp
semantic_scholar_id: 16634eea7de7d97aa9fb6b0318f1abd96f733e03
abstract: >-
  Corpus-level long-context reasoning requires agents to acquire and integrate evidence across document collections that exceed their context windows. Existing agent harnesses enable incremental access to these corpora, but acquired evidence and evolving conclusions often remain entangled in a growing interaction history, leading to unbounded exploration and evidence-state drift. We present LongHarness, a model-agnostic harness that makes the interaction between acquired evidence and evolving conclusions explicit. Its core mechanism, Evidence-Conclusion Coevolution, uses unresolved conclusions to guide exploration toward missing information, while newly acquired evidence strengthens or revises the conclusions that directed the search, coupled with Evidence Lifecycle Management that keeps accumulated evidence current and traceable. On OfficeQA Pro, LongHarness lifts GLM-5.3-Flash exact match from 15.8% to 60.2% on V1 and from 4.4% to 61.1% on V2.
authors:
  - Songtao Huang
  - Zhijie Zhong
  - Xiaohan He
  - Shuaiyu Zhang
  - Zhiyin Yu
  - Li Kang
  - Heng Zhou
  - Yutao Fan
  - Xiangchao Yan
  - Bo Zhang
  - Shiyang Feng
links:
  Paper: https://arxiv.org/abs/2610.13075
---
