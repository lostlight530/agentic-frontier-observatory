# F2-models-algorithms｜MoE 参数选择和训练终点

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `77ce010b0e692f1ecbc3e503ca5264437eca40af` · tree `45703acd7ac66558ae1c5b0652dbec290c2beef3`
Observation cutoff: 2026-12-30T16:22:42Z UTC / 2026-12-31 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

Transformers #50165 在 torchao 提供 config_targets_parameter 时扩展自动参数选取到支持的 expert projections，显式 FqnToConfig 规则覆盖自动选取；#52508 进入 epoch 前检查 global_step >= max_steps。测试源码的 max_steps=3 回放检查参数保持与 checkpoint-3 单目录。

## 1｜Historical comparison / 证据增量

昨日 sampler 保留数据集身份；本轮选取和训练停止是另两项条件，不应归并成训练精度进步

## 2｜Claim boundary and next check / 声明边界

未安装 backend、量化或训练运行，未取得测量值和独立结果

## 3｜Primary sources / 一手来源

- [huggingface/transformers @ 1a69e1c](https://github.com/huggingface/transformers/commit/1a69e1c196bdb58e5a0dafcdd508229bec4114ae) · Git commit time 2026-12-30T14:51:14Z; exact diff read via connector
- [huggingface/transformers @ 368f6c8](https://github.com/huggingface/transformers/commit/368f6c8735123225f2e6fbbaa44ff1a972c4c50e) · Git commit time 2026-12-30T14:02:35Z; exact diff read via connector
