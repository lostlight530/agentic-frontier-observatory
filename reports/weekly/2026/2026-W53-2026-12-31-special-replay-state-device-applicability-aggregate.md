# 2026-12-28..2026-12-31 AS_OF Global聚合 Special — W53聚合专题：可恢复状态、回放先后与设备测试适用性

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-202612-W53-replay-state-device-applicability-aggregate
- Record type: POST_HOC_SPECIAL_EVENT_AGGREGATE / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W53](./2026-W53.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜研究切面

W53包括12月28日到2027年1月3日；本专题只覆盖截至12月31日实际已保管的12月观察。新增的源码证据集中在恢复时写什么状态、顺序上谁应先消费旧状态，以及一次测试是否适用于当前设备和环境。不同对象不拼成一个完成的系统实验

## 2｜固定事件及证据面

| 源码对象 | 实际修改 | 适用边界 |
| --- | --- | --- |
| ADK State #8965 | nested dict/list 若临时变为非 JSON 等价形态，撤去 delta、保留 snapshot；恢复为 JSON 值时重新记录，恢复为原值时不输出变更 | 待提交状态编码差分；不等于外部持久效果 |
| OpenAI Realtime #7088 | 添加可选 unread audio byte limit，涵盖缓冲的 ASCII/base64、payload/overhead 等路径，超过预算时出现 BufferError/关闭路径 | 特定队列缓冲用量约束，非进程总内存上限 |
| ADK replay InterruptTracker | `is_user_reply` 区分 user author 与无 error_code 的真正答复，路径 scope seal 保留未关闭的其他 emitter；模糊回复显式 WorkflowDataError | 历史回放身份；不代表当前用户重新授权 |
| ADK recorded joins | 当 prior run 仍是 recorded JoinNode 未消费 arrival，先保持 buffered rerun，避免新 static run 覆盖旧 arrival；已结束 pending task 先处理 | 对已记录 join 顺序成立，其他 join 规则保留 |
| PyTorch MPI #209933 | 集合通信、点对点和 batched async 测试路径；MPI 未安装、world_size<2、CUDA-aware MPI 不可用等条件明确 skip | 设备与测试适用性；跳过不是测试成功或失败，更不是运行时性能排名 |

本月最后两个 ADK commit 在12月29/30 UTC合入，12月31日日报提供上下文位置。各对象独立核实，不能把同一后验读回补写为原生运行次数

## 3｜可检查的组合关系

恢复机制不仅记录最终值：需要保留读时 JSON snapshot、调用/中断稳定身份、记录到的先后顺序、消费回执及新 attempt 的写入边界。若旧到达被重跑覆盖或 synthetic error 被误认成真实用户答复，最终返回可能表面正常，却无法解释实际执行路径。测试层另需记录环境是否满足 MPI、设备与 rank 条件，不把 skip 加入 pass 的分母

这是截至12月31日的五项固定源码比较；无外部 GPU、MPI 或 Agent runtime 执行。本周及自然月仍 OPEN。

## Original source references / 原始来源与日期

- [google/adk-python @ 955eb45](https://github.com/google/adk-python/commit/955eb45492ffb14d7902556399efef162091ed42) — `955eb45492ffb14d7902556399efef162091ed42`；Git提交记录 `2026-12-29T00:46:22Z` UTC / 2026-12-29 08:46:22 Asia/Shanghai；fix(sessions): resume tracking a nested container that becomes JSON again
- [openai/openai-agents-python @ 51a3614](https://github.com/openai/openai-agents-python/commit/51a36140b7a682c2adc35245d68018b9fa2739f1) — `51a36140b7a682c2adc35245d68018b9fa2739f1`；Git提交记录 `2026-12-29T13:16:50Z` UTC / 2026-12-29 21:16:50 Asia/Shanghai；fix: add an optional byte limit for unread Realtime audio (#7088)
- [google/adk-python @ 16cba76](https://github.com/google/adk-python/commit/16cba76fc36b4ebdde971e68477272707ee8a4ca) — `16cba76fc36b4ebdde971e68477272707ee8a4ca`；Git提交记录 `2026-12-29T23:23:30Z` UTC / 2026-12-30 07:23:30 Asia/Shanghai；fix(workflow): close only the sealed interrupts during workflow replay
- [google/adk-python @ c59d01d](https://github.com/google/adk-python/commit/c59d01d63b1fa5549a1637be1512047c7167d9eb) — `c59d01d63b1fa5549a1637be1512047c7167d9eb`；Git提交记录 `2026-12-30T08:45:18Z` UTC / 2026-12-30 16:45:18 Asia/Shanghai；fix: hold workflow reruns until recorded joins consume the prior run
- [pytorch/pytorch @ 5a95e36](https://github.com/pytorch/pytorch/commit/5a95e36f3cac03dd76bd13ba310059abf9d573ea) — `5a95e36f3cac03dd76bd13ba310059abf9d573ea`；Git提交记录 `2026-12-30T15:52:16Z` UTC / 2026-12-30 23:52:16 Asia/Shanghai；[TEST][Distributed] Add proper MPI testing (#209933)

## Repository relations / 既有观察

[Dec30 integrated Daily](../../daily/2026/12/2026-12-30.md) · [Dec31 integrated Daily](../../daily/2026/12/2026-12-31.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
