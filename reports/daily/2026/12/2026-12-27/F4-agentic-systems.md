# F4｜智能体系统

Status: NEW_FIXED_SOURCE
Observed: 2026-12-26T16:15:32Z UTC / Asia/Shanghai 2026-12-27
Source class: PROJECT FACT / ANALYSIS

## Observation / 观测
OpenAI #7023 手动压缩即使 force 也保护未完成同步函数调用及 hosted MCP approvals；检查选择的输入与回滚历史，并在 provider 返回后刷新存储以决定是否替换；新读源码而非新发布断言

## Evidence / 证据
- <https://github.com/openai/openai-agents-python/commit/a5c9c90380becbdc8f5a882e08f911b6a845918f>

## Boundary / 边界
Source observation only; no external execution, independent replay or deployment acceptance claimed
