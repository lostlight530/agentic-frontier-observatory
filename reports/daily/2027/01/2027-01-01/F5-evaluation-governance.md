# F5-evaluation-governance｜Guardrail 输入隔离与声明回调的作用域

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `9e325b78588b6c622b386456c54877e8afbe3b65`
Observation cutoff: 2026-12-31T16:23:19Z UTC / 2027-01-01 00:23:19 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

OpenAI #7155 对从文本转换的输入，为每个 guardrail 独立构造消息表示，并先完成复制再启动检查，以避免复制失败留下已启动兄弟 task；既有 str/list 分支与共享 RunContext 边界需区分。#7154 的 agent graph 增加 include_declared 与 include_agent_tools 控制，限制仅声明的 handoff 目标在 checkpoint owner 或授权 workspace 判断中的作用

## 1｜Historical comparison / 证据增量

Dec31 final-answer citations 与 retrieval 来源分母分离；今次进一步把评价检查输入的独立性与授权/状态 owner 的图可达性分开。存在某个 guardrail 不代表全部调用都隔离或已独立验收

## 2｜Claim boundary and next check / 声明边界

不执行评测或 guardrail，未审计所有分支和平台部署；预期测试通过并未由本轮证实。后续需要实际相同请求下 guardrail input before/after 与授权快照回执

## 3｜Primary sources / 一手来源

- [openai/openai-agents-python @ be98104](https://github.com/openai/openai-agents-python/commit/be98104e8998e890d48122ea3eeb57687c793aa8) · Git commit time 2026-12-31T11:09:15Z; fixed diff retrieved and read
- [openai/openai-agents-python @ f608b22](https://github.com/openai/openai-agents-python/commit/f608b22132b08b390016043a27e34cbe3ffccbfb) · Git commit time 2026-12-31T09:17:42Z; fixed diff retrieved and read
