# 2026-12-21..2026-12-27 Global聚合 Special — W52聚合专题：Wire 容量、会话保管、取消与用量口径

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-202612-W52-wire-session-outcome-accounting-aggregate
- Record type: POST_HOC_SPECIAL_EVENT_AGGREGATE / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W52](./2026-W52.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜研究切面

数据分析不能把 wire 形状检查、guardrail 记录、会话存储和运行计量都写成一个 success flag。12月21–27日四类 API 边界的固定修改使这种分层可以针对具体源码，而不是仅做理论叙述

## 2｜证据条目

| 事件 | 实际改变 | 可观察判定层 |
| --- | --- | --- |
| MCP Python SDK #4173 | ElicitResult.content 对多选 list 增加长度界限，测试接受1000元素并覆盖稍后的 tools/call inputResponses 形状 | wire validation；不说明业务枚举值是否合法 |
| OpenAI guardrail #6924 | 实际 commit 差分只改变 `tests/test_tool_guardrails.py`，查看 guardrail spans、失败与父子关联的断言 | test-source evidence；不能仅凭标题声称运行时代码新功能 |
| Encrypted session pop #6996 | 内建 backend 的受验证 pop 路径在认证之前避免不可逆删除/保留历史，SQLAlchemy、SQLite、Redis 等各自有具体实现 | 数据保管控制；自定义 backend 或覆写方法不自动继承同样的原子性 |
| Server-managed calls cancellation #7020 | 取消正在执行的服务端管理工具批次时标记不安全恢复边界，测试区分立即取消、后处理及重新输入 | 取消/恢复资格；不证明此前外部调用没有副作用 |
| Response usage total #7021 | total_tokens 未提供、input/output 均严格 int 时推导 normalized total；共享多类 Responses 与 compaction 入口 | 归一后的计量字段；explicit null/0/其他已有值不是同一种缺失 |

MCP 和 OpenAI 是两条发布者来源链；OpenAI 内不同补丁是多个工程对象而非多方证实。把测试文本的变动单独标明能够避免标题与实现范围误判

## 3｜端到端对账的最小证据面

研究应用可在入站时记录版本与 shape 决策，在调用阶段关联 guardrail span、授权和调用 ID，在持久层记录认证与写入/删除结果，在取消后记录已发请求与可能存在的效果，在评价层保留原始 usage 和归一化值。若其中一层只有收据缺失或不适用，不能以剩余层通过推导端到端全部完成

这种分层允许看出值是否真实、计算是否有适用条件、故障能否回溯。此处固定差分与测试源为证，没有运行实际评测、存储或生产计量，不修周界原始缺口。

## Original source references / 原始来源与日期

- [modelcontextprotocol/python-sdk @ 8472c8a](https://github.com/modelcontextprotocol/python-sdk/commit/8472c8a24364fe3015cae5948de5f58904edd708) — `8472c8a24364fe3015cae5948de5f58904edd708`；Git提交记录 `2026-12-21T07:14:43Z` UTC / 2026-12-21 15:14:43 Asia/Shanghai；Bound ElicitResult.content multi-select list length at wire validation (#4173)
- [openai/openai-agents-python @ 83a2710](https://github.com/openai/openai-agents-python/commit/83a271084d1e378457d7ed92ec492675855bc55c) — `83a271084d1e378457d7ed92ec492675855bc55c`；Git提交记录 `2026-12-22T03:04:32Z` UTC / 2026-12-22 11:04:32 Asia/Shanghai；fix: record callback failures on function tool guardrail spans (#6924)
- [openai/openai-agents-python @ 9143a2b](https://github.com/openai/openai-agents-python/commit/9143a2b14e97d3b1aca7965f51080f7d6eda08fb) — `9143a2b14e97d3b1aca7965f51080f7d6eda08fb`；Git提交记录 `2026-12-24T01:59:13Z` UTC / 2026-12-24 09:59:13 Asia/Shanghai；fix: preserve encrypted session history when pop authentication fails (#6996)
- [openai/openai-agents-python @ 28adcea](https://github.com/openai/openai-agents-python/commit/28adceafc3f9c15b35b9bc66da69467b89221c22) — `28adceafc3f9c15b35b9bc66da69467b89221c22`；Git提交记录 `2026-12-25T07:46:00Z` UTC / 2026-12-25 15:46:00 Asia/Shanghai；fix: reject unsafe resume after cancelling server-managed function calls (#7020)
- [openai/openai-agents-python @ fa042d9](https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f) — `fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f`；Git提交记录 `2026-12-25T09:24:28Z` UTC / 2026-12-25 17:24:28 Asia/Shanghai；fix: derive missing token totals in Responses usage (#7021)

## Repository relations / 既有观察

[Dec22 integrated Daily](../../daily/2026/12/2026-12-22.md) · [Dec24 integrated Daily](../../daily/2026/12/2026-12-24.md) · [Dec26 integrated Daily](../../daily/2026/12/2026-12-26.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
