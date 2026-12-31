# 2026-12-27 Global Special — vLLM Embedding：批次不变性、归一化精度与计算可复现

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-20261227-vllm-batch-invariant-pooling
- Record type: POST_HOC_SPECIAL_EVENT_RECONCILIATION / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W52](./2026-W52.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜问题：同一文本为何可能出现不同嵌入

将同一文本单条请求、置于多条批次请求或更改周边文本后，batch invariance 关注该条结果是否因批次构成和数值路径变化而改变。这对于向量检索索引、固定评测输入与缓存一致性很重要；不应把它和总体检索召回率、模型权重变化或生产吞吐混为一谈

本次选择12月27日 vLLM #72091 的实际源码变更。12月28日观察日报晚于发布时点，当前专项于12月31日重读

## 2｜开启配置时的精确处理

`vllm/model_executor/layers/pooler/activations.py` 在 `VLLM_BATCH_INVARIANT` 开启时换用显式 float32 中间张量，计算归一化所需平方聚合并对 norm 下界进行截断，然后转换为 pooled_data 原 dtype；一般场景保留原归一化路径。这一点区分了配置门控的计算方法和普遍的精度承诺

提交同时修改 `docs/features/batch_invariance.md` 与两个测试文件。FP16 溢出用例断言输出仍为 torch.float16、范数接近1；另一测试比较同一 embedding 在独立调用和批调用得到的逐位数据，明确列出不匹配样本。近似范数和逐位相等是两种不同测试谓词，不能互相替代

## 3｜研究设计与判断

要验证可用性，固定具体模型版本与 tokenizer、设备、dtype、batch-invariant配置和执行环境；对同一输入分别执行单条、混批、不同位置或长度的批次，保存逐元素或逐字节比较收据。进一步查检索质量才需要固定语料、索引和评价指标。Norm 误差虽小仍可能影响近邻排序；bitwise 相等也不自行说明 embedding 的语义质量

目前证据仅表明实现新增了一个有配置前提的归一化路径和针对性测试设计，没有执行 GPU 或真实检索。该补丁属于方法与计算确定性研究，而非新模型发布。

## Original source references / 原始来源与日期

- [vllm-project/vllm @ a2e99a6](https://github.com/vllm-project/vllm/commit/a2e99a6467ae81a30dfd50f7980245d4ec022a79) — `a2e99a6467ae81a30dfd50f7980245d4ec022a79`；Git提交记录 `2026-12-27T14:04:26Z` UTC / 2026-12-27 22:04:26 Asia/Shanghai；[Bugfix][Pooling] Make embedding normalization batch invariant under VLLM_BATCH_INVARIANT (#72091)

## Repository relations / 既有观察

[Dec28 integrated Daily](../../daily/2026/12/2026-12-28.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
