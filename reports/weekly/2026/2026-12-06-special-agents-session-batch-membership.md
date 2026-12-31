# 2026-12-06 Global Special — Agents SDK 工具批次持久化：快路径与成员关系

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-20261206-agents-session-batch-membership
- Record type: POST_HOC_SPECIAL_EVENT_RECONCILIATION / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W49](./2026-W49.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜为什么这是系统事件

Agent 一轮中可能并行产生多组 function call 与 output，会话持久化既要选择属于本批的条目，又要避免反复遍历全部历史。12月6日上游合入的改动以减少批次保存时重复搜索为目标；12月7日日报才观察到该固定提交，不能写成12月7日发布

核心问题不是速度宣传，而是优化是否维持原有成员计算、身份配对和特殊条目处理。若快路径仅根据长度或近似 type 将混合批次当成普通函数输出，可能提高速度却丢失合法记录，或者把别轮 output 误匹配到当前 call

## 2｜固定实现与可检查不变量

`src/agents/run_internal/session_persistence.py` 新增 `_is_plain_function_batch(items)`。仅当实际对象是 list、数量不少于8、首项为 ToolCallItem、owner 为精确 Agent 类型时进入进一步检查；逐项核对 call/output 类型、raw item 形状、owner identity、item.type 以及非空唯一 call_id。形成 calls/outputs 两个集合并要求匹配。非普通批次、混入不满足约束的对象仍由一般路径处理

`src/agents/run.py` 和 session persistence 配合使用该专用判断；它是有前置谓词的优化而非对任意历史实施去重。测试源 `tests/test_agent_runner.py` 新增多批次会话中每个调用及输出均保留的断言。真实性能仍需测量历史规模、每批数量、对象类型和存储后端，不可从减少搜索次数推导确定的吞吐倍率

## 3｜如何区分优化与语义退化

对普通大批次和含重复 ID、异 owner、混合 item 类型、小批次分别比较快路径前后的已入库顺序和配对集合；再对照回放输入是否完整。身份集合一致并不保证外部工具效果已提交，数据库可读也不证明后端实际执行次数。以实际等价的保存结果为首要判定，再比较成本

本记录仅确认源码设计与对应测试定义。原始观察回指12月7日；该日的其他推理块/重新连接问题不是本专题的第二个事件。

## Original source references / 原始来源与日期

- [openai/openai-agents-python @ a63c611](https://github.com/openai/openai-agents-python/commit/a63c6112882b1c6d9bee9a74b057208d6dd10d92) — `a63c6112882b1c6d9bee9a74b057208d6dd10d92`；Git提交记录 `2026-12-06T08:14:35Z` UTC / 2026-12-06 16:14:35 Asia/Shanghai；Avoid quadratic searches when saving function tool batches to sessions (#6249)

## Repository relations / 既有观察

[Dec07 integrated Daily](../../daily/2026/12/2026-12-07.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
