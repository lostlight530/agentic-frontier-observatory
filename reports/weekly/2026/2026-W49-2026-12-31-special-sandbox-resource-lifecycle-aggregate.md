# 2026-12-01..2026-12-06 Global聚合 Special — W49聚合专题：沙箱归档容量、资源归属与写入完成

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-202612-W49-sandbox-resource-lifecycle-aggregate
- Record type: POST_HOC_SPECIAL_EVENT_AGGREGATE / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W49](./2026-W49.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜研究切面

早期12月的工具执行链同时面对资源的三个生命周期问题：接收入站数据时资源消耗是否受限、创建后的对象由谁清理、写入调用何时能够宣布完成。四个固定变更来自同一 OpenAI SDK 发布者，合入日期是工程事件，不是部署或多方独立证实

本聚合覆盖12月1–6日在 W49 内的部分，不把11月30重复算作12月原始观察。具体源码事件来自12月3日及5日原日报

## 2｜逐对象证据

| 对象 | 可检查变化 | 判断边界 |
| --- | --- | --- |
| ZIP member indexing | `archive_extraction.py` 增加 `_open_zip_archive`；max_members 已设置时使用自定义 ZIP 目录 reader，在读取 extractable members 时执行数量约束 | 目录条目边界与解压字节、调用者内存和磁盘配额不是同一指标 |
| Docker cleanup targets | `sandboxes/docker.py` 保留实际取得的容器与卷名，测试覆盖 create/acquisition 后仍对原对象 remove | 名称查找或 session ID 不是所有权回执；不能因此推为跨进程资源所有权正确 |
| Windows named pipe upload | named-pipe socket 不套普通 socket 的关闭写向操作，等待流结束和 exec 状态；退出状态不为0拒绝完成 | 拿到连接和写入返回不等于远端文件完整与持久 |
| Unexpected ChatCompletion response | 非流式调用收到不期望的流式响应形状时保留主诊断并清理响应路径 | 响应形状错误与远端实际效果未知需要分别记录 |

这些改动不构成同一个生产故障的四个步骤，它们覆盖的是四类能独立失败的接缝。前两项涉及资源容量和归属，后两项涉及协议边界与完成语义

## 3｜关系与反例

若上传途中收到 socket EOF，可能只是传输端完成，并未得到子进程实际 exit code；如果同一 session 下容器对象被替代，按可变名称清理存在误标或漏清理的风险。应用应保存取得资源的稳定标识、目标所有权、写入并验证的数量以及终端状态，再把清理失败作为独立结果。容量不足与解析失败也需要不同归因，而不是一律显示“工具执行失败”

源码中已有针对性测试定义，但本次不假定外部 Docker 服务可用或实测负载性能。新的判断是将 acquisition、transfer、acceptance、cleanup 四个可观察阶段区分，供后续故障记录解释，不修改 W49 已有有界周结算。

## Original source references / 原始来源与日期

- [openai/openai-agents-python @ e272023](https://github.com/openai/openai-agents-python/commit/e272023f0953a9adb63085f1dde6c3d62eb966de) — `e272023f0953a9adb63085f1dde6c3d62eb966de`；Git提交记录 `2026-12-02T22:41:37Z` UTC / 2026-12-03 06:41:37 Asia/Shanghai；fix(sandbox): enforce ZIP member limits while reading the directory index (#6365)
- [openai/openai-agents-python @ b99ff4e](https://github.com/openai/openai-agents-python/commit/b99ff4e6e9170fbfe838c99c8b2ab9e84ee69f1d) — `b99ff4e6e9170fbfe838c99c8b2ab9e84ee69f1d`；Git提交记录 `2026-12-02T22:39:06Z` UTC / 2026-12-03 06:39:06 Asia/Shanghai；fix(sandbox): clean up the original Docker container and volumes (#6338)
- [openai/openai-agents-python @ f760312](https://github.com/openai/openai-agents-python/commit/f7603124ff4e4d4f1628265082131293946df7ec) — `f7603124ff4e4d4f1628265082131293946df7ec`；Git提交记录 `2026-12-02T20:17:43Z` UTC / 2026-12-03 04:17:43 Asia/Shanghai；fix(sandbox): wait for Docker named-pipe uploads to finish (#6377)
- [openai/openai-agents-python @ 2f8a270](https://github.com/openai/openai-agents-python/commit/2f8a270dc9f580098a5eac33d0755655ef2467c4) — `2f8a270dc9f580098a5eac33d0755655ef2467c4`；Git提交记录 `2026-12-04T23:06:51Z` UTC / 2026-12-05 07:06:51 Asia/Shanghai；fix(models): explain unexpected responses to non-streaming Chat Completions calls (#6426)

## Repository relations / 既有观察

[Dec03 integrated Daily](../../daily/2026/12/2026-12-03.md) · [Dec05 integrated Daily](../../daily/2026/12/2026-12-05.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
