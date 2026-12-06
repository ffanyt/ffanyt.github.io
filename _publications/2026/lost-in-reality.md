---
title:          "Lost in Reality: Measuring the Form Gap and Distilling Stronger, More Robust VLMs"
date:           2026-11-30 00:01:00 +0800
selected:       true
pub:            "preprint"
pub_last:       ' <span class="badge badge-pill badge-publication badge-secondary">Preprint</span>'
pub_date:       "2026"
venue:          "Preprint"
cover:          /assets/images/covers/lost-in-reality.webp
semantic_scholar_id: 1186430df6dca47c64fd3914a7d8bb50b3a99128
abstract: >-
  Vision-language models read charts, diagrams and math figures well when the figure arrives as a clean digital image, but the same content often reaches them as a printed page, a screen, a projected slide or a hand-drawn copy. To isolate this form gap under a fixed prompt, we build RealForm: RealForm-Syn composites the exact pixels of 1,580 benchmark figures into 4,551 images of 15 real-world media, and RealForm-Real captures a stratified subset as real photographs on screens and paper. All 23 open models we evaluate, from 2B to 397B parameters, lose about 12 points on average on both parts. We then propose REVA (Relative-Evidence distillation with View Asymmetry), which gives the student a harder view of each training image and reweights the teacher's clean-image target by contrasting that view with a blank image, so supervision stays on the visual evidence the view still supports. Across four students from two families, REVA improves over on-policy distillation by 1.9-2.5 points on ten standard benchmarks and by 3.2-6.3 points on RealForm.
authors:
  - Yutao Fan
  - Yibin Huang
  - Heng Zhou
  - Songtao Huang
  - Li Kang
  - Jiwen Yu
  - Yiran Qin
  - Lei Bai
  - Wangmeng Zuo
links:
  Paper: https://arxiv.org/abs/2611.40644
---
