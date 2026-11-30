# 2026-11-30 F4｜智能体、Runtime、Harness 与协议

- logical_date: 2026-11-30 Asia/Shanghai
- execution_started_at: 2026-11-30 08:00 Asia/Shanghai（分钟精度）
- observation_cutoff: 2026-11-30T08:01:49+08:00 / 2026-11-30T00:01:49Z
- observed_at: 有界采集窗口，单次请求精确时间未保留
- preflight_main: b0293e72892fab405f8a7f9c7046e2e34848e16d
- task_id: Global-Native-2026-11-30 / role: Native Producer
- research_status: NO MATERIAL CHANGE IN BOUNDED SOURCES / PARTIAL
- delivery: DRAFT_PROPOSAL_NOT_MERGED

## 研究问题与观察
发行方称 ADK 修正流式持久化、alpha.2 恢复跨 worker 审批；协议发行未变

## Source and time / 信源与时间
- S1｜MCP Registry v1.8.21，2026-11-27T21:30:24Z 发布；记录尺寸限制及 validate 约束属于发行方陈述｜https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.21
- S3｜Google ADK Python v2.15.1，2026-11-25T01:01:43Z 发布；远程 Agent 流式输出持久化修复｜https://github.com/google/adk-python/releases/tag/v2.15.1
- S5｜OpenAI Agents SDK v1.0.0-alpha.2，2026-11-23T20:11:07Z 预发行；跨 worker checkpoint/approval 恢复及格式升级｜https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.2
- S6｜MCP 2026-07-28 stable revision，2026-07-28T16:47:49Z 发布｜https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28
- S7｜A2A v1.0.1，2026-05-28T11:34:36Z 发布｜https://github.com/a2aproject/A2A/releases/tag/v1.0.1
- S8｜IETF draft-07，2026-11-02 发布，Active Internet-Draft，Informational，非正式标准｜https://datatracker.ietf.org/doc/html/draft-agentic-ai-usecases-requirements-07

## 反证与边界
PERSISTENT_TASK_STORE != DURABLE_EFFECT_RECOVERY；没有外部副作用恢复、撤销传播或跨供应商 TCK

## 下一次验证
验证冻结协议、状态、权限与 effect ledger 的相互独立边界

[Integrated Daily](../2026-11-30.md)
