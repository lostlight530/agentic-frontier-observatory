# 2026-11-25 Special — Google ADK 2.15.1：工具校验、跨 Agent 流与发布证据

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-20261125-google-adk-2151-release-boundaries
- Record type: POST_HOC_SPECIAL_EVENT_RECONCILIATION / NON_CANONICAL_RESEARCH
- Event attribution: 2026-11-25 (publisher/local date; related dates in evidence)
- Actual source recheck: 2026-11-27 Asia/Shanghai
- Original Native Daily credit: 0; no historical closure or hypothesis credit change
- Canonical week: [2026-W48](./2026-W48.md); month: [2026-11](../../monthly/2026/2026-11.md)

## Evidence and chronology / 事实与日期

发行说明日期11月24日，GitHub/PyPI分发记录11月25日；版本说明聚焦模型采样、agent-to-agent streaming、工具调用校验和指令路由的稳定性修复。

- Google ADK GitHub release: https://github.com/google/adk-python/releases/tag/v2.15.1
- PyPI package: https://pypi.org/project/google-adk/2.15.1/

2026-12-31 复核：发行页发布时点 `2026-11-25T01:01:43Z`；[PyPI version JSON](https://pypi.org/pypi/google-adk/2.15.1/json) 两个分发文件的 upload_time 分别为 `2026-11-25T01:45:19.649534Z` 与 `2026-11-25T01:45:21.621058Z`，发行及分发活动均发生在11月25日 UTC / Shanghai，与上文发行说明日期11月24日不同。

## Bounded technical analysis / 系统机制

SDK变更不意味着所有应用自动继承安全性。固定package hash及配置，用错误参数、流中断和路由边界作回归测试；分开版本说明日期和可安装工件日期。

## Counterevidence and verification plan / 证据边界

未安装、运行或比较前后版本；PyPI provenance不是下游运行证明。

## Repository relations / 长期观察

[Daily date owner](../../daily/2026/11/2026-11-25.md) is a chronology relation only. This is later distinct research or a scoped material update, not proof of original source access. Keep publication, observation, availability, implementation and completion separated. Existing historical judgments and aggregate Specials are not rewritten.

## Disposition

SOURCE_BOUNDED / NON_CANONICAL. Independent benchmark, deployment, runtime and conformance NOT_EXECUTED. November remains OPEN at the observation cutoff.
