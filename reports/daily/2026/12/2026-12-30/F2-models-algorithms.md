# F2-models-algorithms｜训练采样

Observation 2026-12-29T16:04:40.809Z UTC · PARTIAL_DAY

## Evidence and interpretation

Transformers Trainer 保留 sampler_dataset 原数据集，避免移除无关列同时丢失预计算长度；不证明精度或吞吐

## Primary sources and limits

- [huggingface/transformers @ 3e241e2](https://github.com/huggingface/transformers/commit/3e241e2f47e3714a4d9d254aca010e25bfa23773) — 2026-12-29T15:31:57Z

本轮固定源差分或有界 API 观察；未执行外部实验、部署、独立运行，不主张效果或采用
