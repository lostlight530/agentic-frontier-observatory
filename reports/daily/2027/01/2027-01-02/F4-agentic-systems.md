# F4-agentic-systems｜CI更新不升级运行时与委派边界

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `443c0b36989b145ac5c021257e9a357d311c964d`
Observation cutoff: 2027-01-01T16:02:09Z UTC / 2027-01-02 00:02:09 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

OpenAI SDK近期首项1f447a8只修改release-please workflow dependency；ADK仍22d9bd6；中国侧Qwen DW1 85dbb1d明确Slice1与待提案部分、46ca751区分静态预检、一次运行预算及恢复语义，可作为源码范围对照；

## 1｜Historical comparison / 证据增量

当前全球SDK可见首项改变不代表其运行时升级；Qwen为跨仓同源对照，不独立计数；

## 2｜Claim boundary and next check / 声明边界

不运行SDK、受管工作区、恢复或数据库，无真实委派、持久尾部及外部效果接收；

## 3｜Primary sources / 一手来源

- [openai/openai-agents-python @ 1f447a8](https://github.com/openai/openai-agents-python/commit/1f447a8bb80038fcd9e7db494eb5b86b84a4d34b) · Git commit time 2027-01-01T05:50:52Z; fixed diff retrieved and read
- [google/adk-python @ 22d9bd6](https://github.com/google/adk-python/commit/22d9bd6995aa37098a691673ee372e928aae64a2) · Git commit time 2026-12-31T13:51:33Z; fixed diff retrieved and read
- [QwenLM/qwen-code @ 85dbb1d](https://github.com/QwenLM/qwen-code/commit/85dbb1df376dd64dd1958f92bd7ec422e477079c) · Git commit time 2027-01-01T16:00:09Z; fixed diff retrieved and read
- [QwenLM/qwen-code @ 46ca751](https://github.com/QwenLM/qwen-code/commit/46ca751ece83185631c3aedbe7416873f89350b2) · Git commit time 2027-01-01T15:41:05Z; fixed diff retrieved and read
