# F4｜智能体系统

Status: NEW_FIXED_SOURCE
Observed: 2026-12-24T04:28:50.724Z UTC / Asia/Shanghai 2026-12-24
Source class: FACT / G2

## Observation / 观测
ADK 671d97114bdfded7ce34af99e0723f841a47d67c，2026-12-24T00:14:26Z，FunctionTool 增加 unwrap_signature_chain 识别 partial 已绑定关键字并过滤模型调用输入；测试源同时覆盖 JSON Schema 开关和 require_confirmation 收到未绑定参数；另 d6d9008a7a006c83e234d0e50f0ac12c363fc7dd（01:48:22Z）将 Google API MCP endpoint 的 ADC 改为异步 header_provider，实际 refresh 在线程锁内，调用者提供的 header 可覆盖；源码和提交明确无 ReadonlyContext 时不能调用 provider，非 Google host 不附 ADC；授权链、调用环境和凭据刷新分层，不等于已证实跨系统授权

## Evidence / 证据
- [Primary source](https://github.com/google/adk-python/commit/671d97114bdfded7ce34af99e0723f841a47d67c)
- [Dynamic MCP headers](https://github.com/google/adk-python/commit/d6d9008a7a006c83e234d0e50f0ac12c363fc7dd)

## Boundary / 边界
Repository/source document observation only, not independent runtime execution; no causal claim or unobserved transition
