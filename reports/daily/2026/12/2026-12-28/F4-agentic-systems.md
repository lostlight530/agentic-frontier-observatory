# F4｜智能体系统

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `e8cd4c3f582cc4a02e689095dfb8364b3d3b58aa` · tree `c0c1c0ef9ace034e3d3aab3c9530e9b9c01b8edb` (non-truncated)
Cutoff: 2026-12-27T17:04:52Z UTC / 2026-12-28 01:04:52 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NEW_FIXED_SOURCE

## Observed evidence / 观察证据

OpenAI Agents SDK #7046 声明自定义 handoff 可能目标，使恢复 RunState 的 Agent 身份映射可枚举；该列表不限制 callback 实际路由或新增模型工具权限；#7047 将内部 approval resume checkpoint 从已完成 agent-tool 的 tool_use_behavior callback 移除；源码测试直接、嵌套、批准及拒绝路径

## Interpretation, counterevidence and next observation / 判断与边界

Agent 图持久可恢复并非授权，内部保管结构与最终工具结果不可混同；未运行SDK，不证明真实批准、恢复或权威接收端效果

本轮仅固定源码/一手规范文档审查，不执行、部署或测试外部项目，不宣称相同来源重复读取为独立证据；源发布时间和实际观察时间分别登记，尚未接受的候选不得冒充主干结果

## Primary sources / 一手来源

- [OpenAI custom handoff](https://github.com/openai/openai-agents-python/commit/5df9ecb8524f73762e8a25bb8e4a5e78ccb21aff) — 2026-12-27T07:43:10Z
- [OpenAI callback checkpoints](https://github.com/openai/openai-agents-python/commit/fe31d448727972960c03f63e3fe72750923a7f84) — 2026-12-27T07:42:37Z
