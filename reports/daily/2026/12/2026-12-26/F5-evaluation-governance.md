# F5｜评测与治理

Status: NEW_MEASUREMENT_BOUNDARY
Observed: 2026-12-26T02:26:28.828Z UTC / Asia/Shanghai 2026-12-26
Source class: PROJECT FACT / ANALYSIS

## Observation / 观测
#7021 合并2026-12-25T09:30:02Z；测试明确 omitted total 为7+5=12，而 explicit null 的投影为0，显式15保留15；归一化数值、真实计费与原始 wire 可区分. 没有独立运行验证

## Evidence / 证据
- [Source anchor](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f)

## Boundary / 边界
Source observation only; no external execution, independent replay or deployment acceptance claimed
