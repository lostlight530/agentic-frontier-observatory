# F1-history-theory｜回绕中的类型身份与任务输入范围

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `9e325b78588b6c622b386456c54877e8afbe3b65`
Observation cutoff: 2026-12-31T16:23:19Z UTC / 2027-01-01 00:23:19 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

ADK 固定差分 345588e 修改 rewind delta：首先比较确切 Python 类型，递归处理常见容器及 OrderedDict 的有序内容，避免 True 与 1、整数与浮点因值比较相等而跳过应恢复的变更。另一差分 827e6ed 防止将恢复任务的 function response 当作原始 node_input，并将 invocation ID 传入范围追溯

## 1｜Historical comparison / 证据增量

在 Dec31 的中断/Join 保存后，本轮新增语义层面的边界：同样的值不一定是同类型状态；同一个恢复事件不等于任务最初的输入。没有从理论区分推断实际完整恢复

## 2｜Claim boundary and next check / 声明边界

测试定义涉及嵌套状态和原类型恢复，并非本轮运行；没有旧/新会话实测、迁移内容或外部效果。后续核对同一会话明确保存的 type、scope、input 与恢复状态

## 3｜Primary sources / 一手来源

- [google/adk-python @ 345588e](https://github.com/google/adk-python/commit/345588edfca66298f636d6dcebcde98095ead6e0) · Git commit time 2026-12-30T22:44:55Z; fixed diff retrieved and read
- [google/adk-python @ 827e6ed](https://github.com/google/adk-python/commit/827e6ed47efc2f3826c08392acab4f245377968e) · Git commit time 2026-12-30T20:32:56Z; fixed diff retrieved and read
