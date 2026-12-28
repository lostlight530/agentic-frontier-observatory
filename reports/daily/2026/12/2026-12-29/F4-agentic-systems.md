# F4｜智能体系统

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `42b78876176996bdbcacee1b4b5dd29c7dfb65de` · tree `0ee560d0257317ac7b0e2025cb2ed032beecb8da` (non-truncated)
Cutoff: 2026-12-28T16:18:41.775Z UTC / 2026-12-29 00:18:41 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NEW_FIXED_SOURCE

## Observed evidence / 观察证据

OpenAI SDK #7015 在已审批工具运行前验证 staged persistent reasoning renewal，并在适用时复用已核验的下一轮 model adapter；#7051 调整 model-call-start 与计次顺序，源码测试以启动阶段 steering 修正且 max_turns=1 验证仅一次实际模型请求

## Interpretation, counterevidence and next observation / 判断与边界

先前审批不自动保证新适配器可接受续期；启动事件与请求分派不等价，源码测试预期不证明真实外部工具执行；需同一授权、适配器、请求与实际作用回执

本轮仅固定来源、差分、公开规范及可见查询审查，未运行或部署外部项目，未独立执行上游测试；候选和实际已接受状态不同，来源发布时间与本次观察时间分列

## Primary sources / 一手来源

- [OpenAI staged renewal gate](https://github.com/openai/openai-agents-python/commit/d5880694c1e9abc9879ed9c833ac7908950a34e1) — 2026-12-28T06:51:53Z
- [OpenAI model-start steering](https://github.com/openai/openai-agents-python/commit/3c8538c1937d1a5f0455bd96d39e7409d2ed3312) — 2026-12-28T02:11:42Z
