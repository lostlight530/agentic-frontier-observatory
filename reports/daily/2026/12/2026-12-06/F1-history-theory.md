# 2026-12-06 F1 History / Theory

- Integrated task: global-native-daily-20261206; producer Codex.
- Preflight main: 3360ae804a418940dab601c8f4b671445815407e.
- Observation date: 2026-12-06 Asia/Shanghai; selected-source as-of, not an all-day census.
- Disposition: UNCHANGED_BOUNDARY / SELECTED_CONTEXT.

## Fact and source-bound observation / 事实
Typed observation and semantic truth remain separate. Dec01–05 identity, policy and authority predicates are not replaced by a storage sentinel fix.

## Evidence / 证据
- [SQLite null-tail change](https://github.com/openai/openai-agents-python/commit/f5b9a6e8a1efd5d8fe8f3407ac1bce84775ae158), committed 2026-12-05T19:47:34Z.
- [MCP stdio disconnect diagnostics](https://github.com/openai/openai-agents-python/commit/c2c518f991c0abe0df97289a05f2f6cf0d11a1e3), committed 2026-12-05T19:23:50Z.
- [Unix shell workspace entry](https://github.com/openai/openai-agents-python/commit/1fe17dafefd1e72bc99410cb6171d1c6e4cb97e0), committed 2026-12-05T17:19:10Z.
All three are one publisher lineage, not three independent replications. They fall on Dec06 Asia/Shanghai; commit time is not release or deployment time.
Selected implementation and test patches were actually fetched. External SDK, MCP subprocess, macOS sandbox and provider tests NOT_EXECUTED.

## Interpretation and counterevidence / 分析与反证
A falsey value can carry information; collapsing it to absence is a lossy projection, not a theorem about all agent memory.
No external project, provider, benchmark or production runtime executed.

## Continuity / 连续性
[Previous integrated Daily](../2026-12-05.md) retains its original cutoff and later corrections.
Source registry and current watchlist were reread; no source family or hypothesis is created simply to populate this facet.
Known source reuse does not add independent corroboration.

## Unknown and next test / 未验证及下一步
Coverage is selected and bounded; unsearched populations remain UNKNOWN, not proven unchanged.
Retest requires exact object/version and direct run/state/acceptance evidence for any proposed maturity promotion.
This file is a facet of one integrated Daily, not another producer or execution window.

## Evidence recheck 2026-12-07

后续文档复核，不改变原观察截点或执行归属，不计为新日报或独立实验

- 对应证据：[SQLite 空值提交](https://github.com/openai/openai-agents-python/commit/f5b9a6e8a1efd5d8fe8f3407ac1bce84775ae158)
- 判断与改判条件：SQL 存储的空值与记录不存在是不同谓词；若控制结果混同 false 或空列表，则该类推不能成立
