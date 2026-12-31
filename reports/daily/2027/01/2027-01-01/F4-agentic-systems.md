# F4-agentic-systems｜工作区快照冲突、会话尾部与连接 URI

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `9e325b78588b6c622b386456c54877e8afbe3b65`
Observation cutoff: 2026-12-31T16:23:19Z UTC / 2027-01-01 00:23:19 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

OpenAI Agents SDK #7161 引入 sandbox snapshot destination 冲突检查，分离工作区不可覆盖同一 snapshot，保留 untouched agents 的归档；仅特定共享本地宿主 workspace 的目标检查去重，不合并 stop/resume 状态。#7160 明确自定义 SQLAlchemy decoder 在删除 tail 之前执行，异常不会删候选，存储重试/尾部变化可能重复 decoder；ADK 22d9bd6 将原 SQLite URI 保留给 SessionService，带只读 mode 的测试覆盖连接参数

## 1｜Historical comparison / 证据增量

12/31 等待者取消及 cleanup target 仍不证明持久效果；本轮关注保存目标身份、破坏性 pop 的校验次序及 URI 连接行为三个层次。各自源级变化不等于跨存储事务

## 2｜Claim boundary and next check / 声明边界

未创建 sandbox、SQLite 或 SQLAlchemy 服务，无真实并发、文件冲突、故障恢复或外部接收端验收，测试只读

## 3｜Primary sources / 一手来源

- [openai/openai-agents-python @ cbd6444](https://github.com/openai/openai-agents-python/commit/cbd64444f9a92c7b757eb0dd238295ffb19d6044) · Git commit time 2026-12-31T13:46:49Z; fixed diff retrieved and read
- [openai/openai-agents-python @ 01052a9](https://github.com/openai/openai-agents-python/commit/01052a9cb24562db8c5511ffa83262ccf1a963f1) · Git commit time 2026-12-31T12:10:22Z; fixed diff retrieved and read
- [google/adk-python @ 22d9bd6](https://github.com/google/adk-python/commit/22d9bd6995aa37098a691673ee372e928aae64a2) · Git commit time 2026-12-31T13:51:33Z; fixed diff retrieved and read
