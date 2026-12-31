# 2026-12-29 Global Special — ADK 评测分母：非文本回合与显式空字符串的区别

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-20261229-adk-nontext-evaluation
- Record type: POST_HOC_SPECIAL_EVENT_RECONCILIATION / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W53](./2026-W53.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜问题：错误分母能够让评测失真

当 evaluator 以文本为输入，但回合仅包含音频、thought 或不存在内容时，抽取结果可能是空字符串。若直接把没有适用输入等同于被评测的空答案，可能得到 FAILED 或把无意义输入发送给文本判别器；反之将所有空字符串标记为不适用又会漏掉明确给出的空文本任务

12月29日提交针对 PerTurnUserSimulatorQualityV1，而不是 ADK 全部评测器。12月30日日报记录了具体实现的适用性修复，本篇展开该分类对计量的影响

## 2｜分支和回合身份

`src/google/adk/evaluation/simulation/per_turn_user_simulator_quality_v1.py` 增加 `_get_non_thought_text`：只在存在非 thought 的文本 Part 时取得文本，若没有则返回 None；显式 Part(text="") 保持空串

第一轮、中间轮和 stop-signal 回合按各自条件处理。无对应文本时直接构造 NOT_EVALUATED 的结果而不是向文本 judge 发送输入；conversation history formatting 也跳过不含文本的回合，不编造最终文本回答。测试源 `tests/unittests/evaluation/simulation/test_per_turn_user_simulation_quality_v1.py` 逐项核对 score 与 eval_status，覆盖历史序列省略非文本对象及 final response role

NOT_EVALUATED 不是错误，也不等同于 PASS。使用该 evaluator 汇总指标时，配置案例、适用案例、实际 judge 调用、NOT_EVALUATED 及失败需要有可区分计数；不能把无分数项当成零分，也不能用忽略项把空评测批次显示为全通过

## 3｜可验证的设计

按相同回合内容构造四类对照：仅音频、仅 thought、显式空文本、非空文本，检查 evaluator 是否调用 judge、输出状态和 score；再对批次聚合的分母做实际复核。这一验证必须以具体版本、输入对象及运行结果为准

本次只读固定实现与测试源，确认适用性语义变化，未运行 judge 或获得真实准确率。

## Original source references / 原始来源与日期

- [google/adk-python @ d8d8dd3](https://github.com/google/adk-python/commit/d8d8dd31d071a3ca0735599c9a08e3264e6ba0fd) — `d8d8dd31d071a3ca0735599c9a08e3264e6ba0fd`；Git提交记录 `2026-12-29T11:54:23Z` UTC / 2026-12-29 19:54:23 Asia/Shanghai；fix(evaluation): mark non-text turns NOT_EVALUATED in PerTurnUserSimulatorQualityV1

## Repository relations / 既有观察

[Dec30 integrated Daily](../../daily/2026/12/2026-12-30.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
