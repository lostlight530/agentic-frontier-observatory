# F1｜历史理论

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `e8cd4c3f582cc4a02e689095dfb8364b3d3b58aa` · tree `c0c1c0ef9ace034e3d3aab3c9530e9b9c01b8edb` (non-truncated)
Cutoff: 2026-12-27T17:04:52Z UTC / 2026-12-28 01:04:52 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NORMATIVE_COMPARATOR

## Observed evidence / 观察证据

RFC6749 §6 的刷新令牌是否更新由授权服务器决定，签发新令牌时客户端须替换旧令牌；ADK 对响应省略、null 或空刷新令牌字段保留旧值，源码增加三种输入测试；协议允许的字段形状不代表授权从未撤回，也不从凭据存在推导有效许可

## Interpretation, counterevidence and next observation / 判断与边界

规范复核非新发布；需匹配同一授权身份、令牌代际及资源侧验证回执；昨日HTTP 202接受不等于终态，今天新增的是协议凭据生命周期区分

本轮仅固定源码/一手规范文档审查，不执行、部署或测试外部项目，不宣称相同来源重复读取为独立证据；源发布时间和实际观察时间分别登记，尚未接受的候选不得冒充主干结果

## Primary sources / 一手来源

- [RFC 6749 §6](https://www.rfc-editor.org/rfc/rfc6749.html#section-6) — 2012-10，规范重读
- [ADK OAuth refresh](https://github.com/google/adk-python/commit/580c24ee4a96436b039dbabd41f403f1719c791d) — 2026-12-27T10:24:30Z
