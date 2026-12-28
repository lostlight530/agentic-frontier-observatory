# F2｜模型与算法

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `42b78876176996bdbcacee1b4b5dd29c7dfb65de` · tree `0ee560d0257317ac7b0e2025cb2ed032beecb8da` (non-truncated)
Cutoff: 2026-12-28T16:18:41.775Z UTC / 2026-12-29 00:18:41 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NEW_FIXED_SOURCE

## Observed evidence / 观察证据

Transformers #52418 的 trainer 将 batch_rebalance sampler 的 seed 设为显式 data_seed，否则使用训练 seed；测试源用 64 个不同长度样本，比较同 seed 的顺序一致和异 seed/data_seed 的顺序不同

## Interpretation, counterevidence and next observation / 判断与边界

采样顺序控制不证明训练收敛、跨设备确定性或模型质量；源码断言不等同于实际通过；后续固定训练数据、分布式配置、模型及生成的样本序列再独立测量

本轮仅固定来源、差分、公开规范及可见查询审查，未运行或部署外部项目，未独立执行上游测试；候选和实际已接受状态不同，来源发布时间与本次观察时间分列

## Primary sources / 一手来源

- [Transformers sampler seed](https://github.com/huggingface/transformers/commit/0f3d56af72e66274b49749e19bff41ca601fe0a3) — 2026-12-28T15:55:27Z
