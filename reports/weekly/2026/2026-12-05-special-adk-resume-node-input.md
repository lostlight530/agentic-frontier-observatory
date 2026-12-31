# 2026-12-05 Global Special — ADK 中断恢复：节点输入的身份、位置与作用域

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-20261205-adk-resume-node-input
- Record type: POST_HOC_SPECIAL_EVENT_RECONCILIATION / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W49](./2026-W49.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜问题与原始观察

单轮 LlmAgent 作为 Workflow 子节点时，模型需要的是该节点的输入，而不是父工作流面向人的起始消息。若工具确认中断后临时输入已经从 session.events 移除，直接恢复模型调用可能丢失节点上下文；反过来，在历史尾部重新插入 user message 又可能遮蔽最后的 FunctionResponse，使恢复重复发起确认

这不是模型推理质量问题，而是执行历史重建和节点身份的边界。12月5日的原始日报记录的是恢复上下文和复制策略；本篇于12月31日重新读取该具体补丁，将恢复时的输入插入位置作为独立研究对象

## 2｜源码边界与变化

补丁在 `src/google/adk/workflow/_llm_agent_wrapper.py` 增加 `_find_resume_input_insert_index`，从 active events 中筛选同节点或子树。已存在合适 user-role 输入时跳过；寻找插入锚点时，如果当前 invocation_id 存在，排除不匹配的 event invocation。路径、isolation_scope、branch 的检查与去重兼容条件分别处理，不能简化为所有旧事件都具有严格身份

恢复时由 `prepare_llm_agent_input` 在该次 node run 的首个 active event 前插入临时输入，并使用锚点 timestamp 保存排序；缺少 node_path、找不到既有锚点或已存在输入时直接跳过。初始单轮模式仍走原添加路径，任务委派模式并不共用同一注入机制

测试源 `tests/unittests/workflow/test_llm_agent_as_node.py` 将预期的恢复序列从仅 FC/FR 改为 worker input → model FC → user FR，并保留 root msg 不进入子节点的控制。该断言支持检查 history shape，不是外部工具成功或业务终态回执

## 3｜反例、验收面与结论

可构造同一 node_path、两个 invocation 的历史，以及同一路径不同 branch/isolation_scope 的输入，分别确认去重、插入及恢复后的末尾 FunctionResponse。成功标准应比较固定历史、传给模型的事件序列及确认身份，而非仅观察最终文本正常。临时输入恢复属于会话语义，不能用来代替授权有效性或外部副作用核查

当前结论：补丁为特定恢复路径提供了可检查的输入重建机制；兼容缺失 invocation_id 的分支需要单独看待。源码与测试定义已读取，未运行上游测试。

## Original source references / 原始来源与日期

- [google/adk-python @ b207369](https://github.com/google/adk-python/commit/b207369167d22d59c8c4e4f5b355335959e1fbf6) — `b207369167d22d59c8c4e4f5b355335959e1fbf6`；Git提交记录 `2026-12-04T20:46:10Z` UTC / 2026-12-05 04:46:10 Asia/Shanghai；fix: restore single-turn node input when resuming a workflow

## Repository relations / 既有观察

[Dec05 integrated Daily](../../daily/2026/12/2026-12-05.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
