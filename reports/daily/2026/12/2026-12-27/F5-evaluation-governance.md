# F5｜评测与治理

Status: NEW_MEASUREMENT_BOUNDARY
Observed: 2026-12-26T16:15:32Z UTC / Asia/Shanghai 2026-12-27
Source class: PROJECT FACT / ANALYSIS

## Observation / 观测
固定源码测试 test_manual_compaction_preserves_call_first_visible_during_rollback_refresh 中 provider 只调用一次但存储未替换，test_manual_compaction_waits_for_all_parallel_calls 未完成调用阻断压缩；这是模拟测试设计而非本次执行结果

## Evidence / 证据
- <https://github.com/openai/openai-agents-python/commit/a5c9c90380becbdc8f5a882e08f911b6a845918f>

## Boundary / 边界
Source observation only; no external execution, independent replay or deployment acceptance claimed
