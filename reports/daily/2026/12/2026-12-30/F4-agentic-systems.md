# F4-agentic-systems｜回放与资源

Observation 2026-12-29T16:04:40.809Z UTC · PARTIAL_DAY

## Evidence and interpretation

OpenAI 标记 assistant 文本前 tool calls 改进 replay 分组；可选 unread audio byte limit 单列编码、解码及 overhead，越界关闭并抛 BufferError，不限制整体内存；分组不证明工具重新执行

## Primary sources and limits

- [openai/openai-agents-python @ 51a3614](https://github.com/openai/openai-agents-python/commit/51a36140b7a682c2adc35245d68018b9fa2739f1) — 2026-12-29T13:16:50Z
- [openai/openai-agents-python @ dd0cc4e](https://github.com/openai/openai-agents-python/commit/dd0cc4e44a210ef5e286f5f2c62f54ac909bc502) — 2026-12-29T08:01:29Z

本轮固定源差分或有界 API 观察；未执行外部实验、部署、独立运行，不主张效果或采用
