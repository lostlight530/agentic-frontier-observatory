# F2｜模型算法

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `e8cd4c3f582cc4a02e689095dfb8364b3d3b58aa` · tree `c0c1c0ef9ace034e3d3aab3c9530e9b9c01b8edb` (non-truncated)
Cutoff: 2026-12-27T17:04:52Z UTC / 2026-12-28 01:04:52 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: LATE_FIXED_SOURCE / NEW_METHOD_BOUNDARY

## Observed evidence / 观察证据

Transformers #44215 新增四种 Granite sequence classification 自动映射及通用分类层，任务接口支持不等于新权重或精度提升；vLLM #72091 在批次不变开关开启时使用 float32 中间状态、平方均值归一化和原dtype返回；其它情况原 F.normalize；测试源码有 FP16 溢出控制及单条/混批嵌入逐位一致性断言

## Interpretation, counterevidence and next observation / 判断与边界

迟阅12月24日对象，不写成今日发布；未执行模型及测试，不将数值目标或接口数量当推理质量；需精确模型、后端、输入与 batch 组成的匹配证据

本轮仅固定源码/一手规范文档审查，不执行、部署或测试外部项目，不宣称相同来源重复读取为独立证据；源发布时间和实际观察时间分别登记，尚未接受的候选不得冒充主干结果

## Primary sources / 一手来源

- [Transformers Granite classification](https://github.com/huggingface/transformers/commit/f49b28caecaa62d8ada68f639d06aad8b2aea7b6) — 2026-12-24T16:42:32Z，迟阅
- [vLLM invariant pooling](https://github.com/vllm-project/vllm/commit/a2e99a6467ae81a30dfd50f7980245d4ec022a79) — 2026-12-27T14:04:26Z
