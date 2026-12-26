# F4｜智能体系统

Status: NEW_FIXED_SOURCE
Observed: 2026-12-26T02:26:28.828Z UTC / Asia/Shanghai 2026-12-26
Source class: PROJECT FACT / ANALYSIS

## Observation / 观测
#7020 合并2026-12-25T07:52:20Z，run_loop.py 追踪 processed_response.functions，并针对 server-managed 取消后恢复边界修改；测试参数含 conversation/chain、首轮/后续、immediate/after_turn. 读差分未运行测试，不能保证实际所有 side effects 已撤销

## Evidence / 证据
- [Source anchor](https://github.com/openai/openai-agents-python/commit/28adceafc3f9c15b35b9bc66da69467b89221c22)

## Boundary / 边界
Source observation only; no external execution, independent replay or deployment acceptance claimed
