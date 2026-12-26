# F2｜模型与算法

Status: NEW_ACCOUNTING_BOUNDARY
Observed: 2026-12-26T02:26:28.828Z UTC / Asia/Shanghai 2026-12-26
Source class: PROJECT FACT / ANALYSIS

## Observation / 观测
#7021 在 ResponseUsage 的 total_tokens 未提供且 input/output 均为严格 int 时推导归一化 total，不改变 wire 字段；explicit null/0/其他数值不被这一条件覆盖，不视为模型性能测量

## Evidence / 证据
- [Source anchor](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f)

## Boundary / 边界
Source observation only; no external execution, independent replay or deployment acceptance claimed
