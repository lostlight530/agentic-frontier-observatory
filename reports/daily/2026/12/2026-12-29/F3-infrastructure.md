# F3｜算力与基础设施

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `42b78876176996bdbcacee1b4b5dd29c7dfb65de` · tree `0ee560d0257317ac7b0e2025cb2ed032beecb8da` (non-truncated)
Cutoff: 2026-12-28T16:18:41.775Z UTC / 2026-12-29 00:18:41 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NEW_FIXED_SOURCE / NO_HARDWARE_MEASUREMENT

## Observed evidence / 观察证据

vLLM #77886 将连续文件系统写失败送入已有 backpressure detector；测试源注入 ENOSPC，经默认失败阈值后验证拒绝新写；PyTorch #191176 将 FSDP memory 用例按 accelerator 及设备能力组织，明确测试设备参数

## Interpretation, counterevidence and next observation / 判断与边界

背压改变准入而非证明缓存持久化恢复；设备测试分类不是测得显存、吞吐或成本；未执行外部代码，后续需同一次 Run、实际设备和资源读数

本轮仅固定来源、差分、公开规范及可见查询审查，未运行或部署外部项目，未独立执行上游测试；候选和实际已接受状态不同，来源发布时间与本次观察时间分列

## Primary sources / 一手来源

- [vLLM filesystem write backpressure](https://github.com/vllm-project/vllm/commit/c857ff89a6ce1f0ecd489dcf35ca30f41d64fcbb) — 2026-12-28T14:39:15Z
- [PyTorch FSDP device test classification](https://github.com/pytorch/pytorch/commit/d304b28900a71299de90591ffdf44257630a9037) — 2026-12-28T14:06:17Z
