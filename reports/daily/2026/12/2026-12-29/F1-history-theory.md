# F1｜历史与理论

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `42b78876176996bdbcacee1b4b5dd29c7dfb65de` · tree `0ee560d0257317ac7b0e2025cb2ed032beecb8da` (non-truncated)
Cutoff: 2026-12-28T16:18:41.775Z UTC / 2026-12-29 00:18:41 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NEW_NORMATIVE_CLARIFICATION

## Observed evidence / 观察证据

MCP #3697 对既有 July 2026 及 draft 的 tools/call 文档增加响应丢失的重试风险提示：一次调用可能已造成效果，trusted server 的 read-only 与 idempotent 注释只协助判断；维护说明明确该修订不拟实质改变规范

## Interpretation, counterevidence and next observation / 判断与边界

规范文档澄清不是新互操作实现或实际重复副作用；丢失响应与未执行不等价，注释身份与真实权限、权威效果证据分开；后续需要同一调用标识及接收端效果记录

本轮仅固定来源、差分、公开规范及可见查询审查，未运行或部署外部项目，未独立执行上游测试；候选和实际已接受状态不同，来源发布时间与本次观察时间分列

## Primary sources / 一手来源

- [MCP lost call response guidance](https://github.com/modelcontextprotocol/modelcontextprotocol/commit/450c57594cee209b626f2fa339f621eeb5caec3e) — 2026-12-28T04:28:27Z
