# F4｜智能体系统 — 2026-12-19

Status: RELEASE_FACT
Cutoff: 2026-12-19T03:28:59Z

## 证据

[G02 · OpenAI Agents Python v0.28.0, bc66eb3](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0)

v0.28.0 列出可选 typed A2A client、按 Agent 的本地 MCP 工具批准，以及 opt-in HTTP 会话续期；三项分别作用于消息、授权和传输状态

## 反证或边界

客户端类型不证明异构握手；会话续期不恢复已撤授权；发布不是接收端效果回执

## 复查条件

固定客户端、接收端、同一业务 ID 和授权状态，复核失败路径中是否出现外部副作用

[Integrated Daily](../2026-12-19.md)
