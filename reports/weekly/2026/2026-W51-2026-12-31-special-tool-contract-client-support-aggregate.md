# 2026-12-14..2026-12-20 Global聚合 Special — W51聚合专题：工具调用合同、响应身份与客户端支持矩阵

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-202612-W51-tool-contract-client-support-aggregate
- Record type: POST_HOC_SPECIAL_EVENT_AGGREGATE / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W51](./2026-W51.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜研究问题

当系统跨模型、工具、协议和应用组合时，文档、SDK 接口和实际支持范围不总是同一层。12月14日 OpenAI 两个 documentation-only changes 与12月19日 MCP 官方矩阵和 strict tool schema 修复形成可比较的证据链：可描述的功能、可正确编码的参数，以及真实运行的能力分别需要自己的凭证

## 2｜原始对象与状态

| 固定对象 | 内容 | 不能外推 |
| --- | --- | --- |
| Tool history documentation #6721 | 修改 input filter 示例，只有 history 全是普通 user/assistant message 才截取最后5项；其他类型保留，避免拆散 tool call/output 与必需 reasoning | 示例更正不是 SDK 自动检查所有用户自定义 filter |
| Background response #6718 | 说明 Runner 不轮询 queued/in_progress 的后台 response；已有 last_response_id 应 retrieve 状态，retrieve 本身不 resume agent run | 空 final_output 不能直接判定无实际请求，更不能不检查状态就重复提交 |
| MCP extension matrix #3668 | 将官方10种 SDK 的 client extension 支持加入表格；上游说明 Go Client Credentials 为 Partial，Swift Apps 为 Partial，Python enterprise identity 流程需应用先取得 ID-JAG，部分仅测试代码的实现不标成支持 | 这是矩阵维护及各版本的源代码阅读报告，不是跨语言实际互操作测试 |
| Strict schema AliasPath #6823 | 修正模型按 advertised 参数名提供输入但验证 alias 是路径的映射；测试覆盖 advertised city、原路径输入、sibling path 与其他 alias | 参数接受不自行授予调用权限，也不意味着实际工具效果成立 |

前三个对象分别为示例、行为描述与支持表，第四为固定实现/测试变更。即使同一 SDK 的两个文档更新同时存在，也要分清它们修正的是历史配对还是异步响应处置

## 3｜组合设计的验收关系

可构造有配对调用与输出的 session 记录，先查 filter 后的事件关系；对后台任务复用原 response ID 查询 terminal/queued/in_progress；调用层使用 schema 中的公开字段并检查实际绑定结果；连接层最后建立准确的 SDK/client/extension 版本矩阵，验证具体会话与目标服务器。四类记录之间使用明确标识关联，不以支持表的勾选替代实际协议结果

本专题保存的是不同证据层次的研究地图及可检查路径，未运行协议一致性或端到端系统测试。周报 W51 仍保留原有有界结算。

## Original source references / 原始来源与日期

- [openai/openai-agents-python @ bad1b66](https://github.com/openai/openai-agents-python/commit/bad1b666776cb63989639ea02151fdad612818fb) — `bad1b666776cb63989639ea02151fdad612818fb`；Git提交记录 `2026-12-14T01:25:19Z` UTC / 2026-12-14 09:25:19 Asia/Shanghai；docs: preserve tool histories in the input filter example (#6721)
- [openai/openai-agents-python @ 5ad8e26](https://github.com/openai/openai-agents-python/commit/5ad8e26b8b7a7b234a4107e04dd0a480f3847c95) — `5ad8e26b8b7a7b234a4107e04dd0a480f3847c95`；Git提交记录 `2026-12-13T19:15:58Z` UTC / 2026-12-14 03:15:58 Asia/Shanghai；docs: explain how to check a background response after an empty run result (#6718)
- [modelcontextprotocol/modelcontextprotocol @ e56928a](https://github.com/modelcontextprotocol/modelcontextprotocol/commit/e56928a15c03c18dfde8ab80ebbe024c0d39d3d8) — `e56928a15c03c18dfde8ab80ebbe024c0d39d3d8`；Git提交记录 `2026-12-19T01:15:00Z` UTC / 2026-12-19 09:15:00 Asia/Shanghai；docs: add the official SDKs to the extension support matrix (#3668)
- [openai/openai-agents-python @ 2e66aa0](https://github.com/openai/openai-agents-python/commit/2e66aa013ca738e06b1cd4d4890a0511de687065) — `2e66aa013ca738e06b1cd4d4890a0511de687065`；Git提交记录 `2026-12-19T22:52:03Z` UTC / 2026-12-20 06:52:03 Asia/Shanghai；fix: accept advertised argument names for strict tools with AliasPath (#6823)

## Repository relations / 既有观察

[Dec14 integrated Daily](../../daily/2026/12/2026-12-14.md) · [Dec20 integrated Daily](../../daily/2026/12/2026-12-20.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
