# F1-history-theory｜回放历史中的中断与汇合

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `77ce010b0e692f1ecbc3e503ca5264437eca40af` · tree `45703acd7ac66558ae1c5b0652dbec290c2beef3`
Observation cutoff: 2026-12-30T16:22:42Z UTC / 2026-12-31 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

ADK 中断恢复区分合成错误 seal 与用户真实回复；`is_user_reply` 同时需要 user author 与无 error_code，InterruptTracker 保留调用所有者并检查作用域。另一提交在已记录 JoinNode 尚未消耗先前 run 时缓冲 rerun，避免以新 static run 覆盖先前到达。

## 1｜Historical comparison / 证据增量

昨天 delta 表示身份问题并不证明任务恢复，今次源级证据把历史再水合、节点重跑和 Join 消耗分开

## 2｜Claim boundary and next check / 声明边界

两次同一项目源码差分非独立证据；没有真实会话恢复、审批有效性或运行效果检验

## 3｜Primary sources / 一手来源

- [google/adk-python @ 16cba76](https://github.com/google/adk-python/commit/16cba76fc36b4ebdde971e68477272707ee8a4ca) · Git commit time 2026-12-29T23:23:30Z; exact diff read via connector
- [google/adk-python @ c59d01d](https://github.com/google/adk-python/commit/c59d01d63b1fa5549a1637be1512047c7167d9eb) · Git commit time 2026-12-30T08:45:18Z; exact diff read via connector
