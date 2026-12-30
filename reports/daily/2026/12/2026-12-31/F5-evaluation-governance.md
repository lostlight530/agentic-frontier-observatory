# F5-evaluation-governance｜最终回答的引用分母

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `77ce010b0e692f1ecbc3e503ca5264437eca40af` · tree `45703acd7ac66558ae1c5b0652dbec290c2beef3`
Observation cutoff: 2026-12-30T16:22:42Z UTC / 2026-12-31 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

OpenAI #7139 改示例仅从最后一条 MessageOutputItem 提取 citations，同时检索来源仍从全 new_items 收集；现有测试造出 intermediate-only 与 both 两种 scripted 分支，前者预期缺最终引用时出错。

## 1｜Historical comparison / 证据增量

检索过的 URL、此前中间回复引用与最终回答引用不是同一证据分母，昨天 evaluator 不适用项边界保持

## 2｜Claim boundary and next check / 声明边界

示例与 scripted fixture 不等于生产 web search 引用准确性、科学事实或官方模型评测实测

## 3｜Primary sources / 一手来源

- [openai/openai-agents-python @ 36e7ad2](https://github.com/openai/openai-agents-python/commit/36e7ad2f84872dfd42ebc2c7f4c2c6b91bfcbe15) · Git commit time 2026-12-30T12:26:07Z; exact diff read via connector
