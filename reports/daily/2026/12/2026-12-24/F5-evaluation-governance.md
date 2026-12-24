# F5｜评测治理

Status: NEW_SOURCE_AND_RECHECK
Observed: 2026-12-24T04:28:50.724Z UTC / Asia/Shanghai 2026-12-24
Source class: FACT / G2

## Observation / 观测
OpenAI Agents SDK 9143a2b14e97d3b1aca7965f51080f7d6eda08fb（01:59:13Z）修复 encrypted session pop 认证失败时历史保留，内建 AsyncSQLite/AdvancedSQLite/SQLAlchemy/Redis 通过标记的 native pop 进行认证与删除边界校验；自定义 backend/wrapper 或覆写 pop 不享有同样原子保证，Redis cluster 单连接还需要单键 EVAL 权限；与 ADK 模型不可覆盖预绑定参数属于不同控制机制，认证失败后不应以删除历史替代恢复；IETF -01 仍为活跃草案，不能作为实际合规回执；未重跑测试或获取生产账本

## Evidence / 证据
- [Primary source](https://github.com/openai/openai-agents-python/commit/9143a2b14e97d3b1aca7965f51080f7d6eda08fb)

## Boundary / 边界
Repository/source document observation only, not independent runtime execution; no causal claim or unobserved transition
