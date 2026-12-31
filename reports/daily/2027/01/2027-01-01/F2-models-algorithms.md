# F2-models-algorithms｜频次惩罚计数与提示修改后的缓存边界

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `9e325b78588b6c622b386456c54877e8afbe3b65`
Observation cutoff: 2026-12-31T16:23:19Z UTC / 2027-01-01 00:23:19 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

Transformers #50659 在服务 API 对 frequency_penalty 采用 [-2,2] 范围检查，超限返回 422；生成路径以生成 token 部分（不含 prompt）频次对 logits 作线性调整，不再简单映射为 repetition_penalty。vLLM #79072 的 Nemotron Shortcut/GDP 源码引入 tail lookback 策略，在特定本地 prefix 缓存配置下考虑尾部编辑，外置 draft model 情况下非零显式 lookback 被测试定义拒绝

## 1｜Historical comparison / 证据增量

Dec31 分析 MoE 参数选择及训练终点；本轮新增两类可观测边界：服务端参数语义与模型特定提示状态重用条件。两项都不能提升模型质量/泛化结论

## 2｜Claim boundary and next check / 声明边界

未运行模型或服务，未验证 OpenAI API 实际兼容、生成结果分布、缓存命中率或延迟收益；vLLM 特定模型结构不能泛化全部模型

## 3｜Primary sources / 一手来源

- [huggingface/transformers @ e8aa2cf](https://github.com/huggingface/transformers/commit/e8aa2cfba67972664fe224cf2326ad6f833a7878) · Git commit time 2026-12-31T15:02:34Z; fixed diff retrieved and read
- [vllm-project/vllm @ 5e068f6](https://github.com/vllm-project/vllm/commit/5e068f6543b1c72edfa67a6c2ea0518e3fdc9c7e) · Git commit time 2026-12-31T15:59:29Z; fixed diff retrieved and read
