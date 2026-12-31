# 2026-12-07..2026-12-13 Global聚合 Special — W50聚合专题：待办状态、恢复资格与文件路径的权威性

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-202612-W50-pending-state-path-aggregate
- Record type: POST_HOC_SPECIAL_EVENT_AGGREGATE / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W50](./2026-W50.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜研究问题

状态恢复中经常把“对象还出现在列表”当成“允许再次执行”。12月9日两个不同开源项目的待审批及队列 patch，加上12月11日沙箱路径处理，两条证据线正好说明状态、意图和资源访问是否成立是不同判断

本篇只分析本周已保留的固定对象；MS-Agent 两次被日报重读属于同一个 commit，不重复计成第二个进展

## 2｜对象关系及技术差异

| 源码事件 | 正确阅读 | 反例 |
| --- | --- | --- |
| OpenAI `get_blocked_tool_approval_call_id` (#6616) | 检查是否仍是 current pending approval，并解析 nested Agent.as_tool owner、invocation identity、approval scope 和 fingerprint；未找到相应已执行阻塞记录等情况返回 None | pending marker 仍存在不意味着操作可以重跑，None 本身不是授权 |
| MS-Agent queued inputs (#1100) | 从日志的 input_event 和 user input_id 推导持久 pending 集合，队列与 held/stopping 状态分开 | UI 队列已显示并不意味着实际工作环已接收或执行输入 |
| ZIP/TAR path component index (#6673) | 将 ZIP path 查重与 parent 检查改为复用路径 component IDs，并保持验证顺序；独立 TAR util 与测试文件同时变化 | 优化索引仍须拒绝非法重复或父子冲突，不等同于可绕过既定路径安全规则 |
| Windows junction source (#6654) | 保留 lexical 路径检查，并在 Windows 上解析实际目录、校验与授权根的相对关系 | 看似位于允许目录的 junction 可指向别处，字符串前缀不能保证实际读取对象授权 |

前两个事件提供恢复资格的证据面，后两个处理文件实体身份；不同系统与存储对象不做性能排名

## 3｜可复核的状态模型

一个审批对象需要同时关联原调用与 owner，批准后尚需确认接收端执行状态。队列事件可依据 input_id 对账，避免把已消费输入当作 pending。路径读取则需要把词法路径和实际解析路径对应到固定的访问 grant。如果应用仅复用 UI 的状态显示，不保存这些身份，恢复策略无法区分尚未完成、已执行但回执缺失和不再合法的操作

当前合入记录及实现/测试源支持这一边界；此处没有执行实际跨平台读取、确认审批或复现服务端副作用。W50已结算的历史假设维持原状。

## Original source references / 原始来源与日期

- [openai/openai-agents-python @ 2cfb142](https://github.com/openai/openai-agents-python/commit/2cfb142f25edf88acab0ed29d6d08ec1b102cff7) — `2cfb142f25edf88acab0ed29d6d08ec1b102cff7`；Git提交记录 `2026-12-09T22:21:14Z` UTC / 2026-12-10 06:21:14 Asia/Shanghai；Let apps identify pending tool approvals that cannot run again (#6616)
- [modelscope/ms-agent @ 0d581a3](https://github.com/modelscope/ms-agent/commit/0d581a39ce653c6601e5a163cf9e8d265f8d664d) — `0d581a39ce653c6601e5a163cf9e8d265f8d664d`；Git提交记录 `2026-12-09T20:36:27Z` UTC / 2026-12-10 04:36:27 Asia/Shanghai；feat(webui): improve queued inputs and session interactions (#1100)
- [openai/openai-agents-python @ 693a278](https://github.com/openai/openai-agents-python/commit/693a278e5b027ff901f76092e7f1a1f5a620b635) — `693a278e5b027ff901f76092e7f1a1f5a620b635`；Git提交记录 `2026-12-11T18:46:06Z` UTC / 2026-12-12 02:46:06 Asia/Shanghai；fix(sandbox): reuse path components during ZIP and snapshot TAR validation (#6673)
- [openai/openai-agents-python @ fde9e0b](https://github.com/openai/openai-agents-python/commit/fde9e0b2adc6c6d16f7ddf458bd93da4c0a78f6b) — `fde9e0b2adc6c6d16f7ddf458bd93da4c0a78f6b`；Git提交记录 `2026-12-11T08:11:40Z` UTC / 2026-12-11 16:11:40 Asia/Shanghai；fix(sandbox): check Windows junction targets before copying files (#6654)

## Repository relations / 既有观察

[Dec10 integrated Daily](../../daily/2026/12/2026-12-10.md) · [Dec12 integrated Daily](../../daily/2026/12/2026-12-12.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
