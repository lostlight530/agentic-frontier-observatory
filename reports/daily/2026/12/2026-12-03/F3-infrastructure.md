# F3｜Infrastructure — 2026-12-03

- logical_date: 2026-12-03 Asia/Shanghai
- observed_at: source collection during December3 session, bounded as-of
- preflight_main: e5a5904de7c682765c8f1e69c335390d84b21437
- producer: Codex / GPT_NATIVE / HUMAN_REQUESTED / NOT_JULES_REPLAY
- task_id: global-native-daily-20261203
- status: PARTIAL_SOURCE_COVERAGE / NO_EXTERNAL_EXECUTION
- delivery: candidate at authoring; final PR/merge readback separate

## Finding
Classification: PROJECT_FACT / SOURCE_CHANGE
ZIP reader checks extractable entries before retention; disabled member limits retain standard reader behavior.

## Evidence and counterevidence
Source identities: S1, listed in [integrated Daily](../2026-12-03.md).
Member count is not total-byte, compute-capacity or infrastructure-wide coverage.
Source existence/merged code != execution != semantic validation.
Upstream tests and author reports retain upstream attribution.
Same-source pages and this facet do not add independent corroboration.

## Continuity and next trigger
December1..2 original cuts and failures remain intact.
Seek object/version-matched primary evidence before promoting the unknown dimension.
[W49](../../../../weekly/2026/2026-W49.md) remains OPEN; no duplicated weekly producer.
No runtime, formal data, Actions, frontend, source registry or historical-body changes.

## Evidence recheck 2026-12-07

后续文档复核，不改变原观察截点或执行归属，不计为新日报或独立实验

- 对应证据：[ZIP 成员限制](https://github.com/openai/openai-agents-python/pull/6365)
- 判断与改判条件：只有成员数受限；压缩后、解压后字节与峰值资源是不同量，须另有测量才能改判
