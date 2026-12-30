# F4-agentic-systems｜恢复与清理的并发身份

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `77ce010b0e692f1ecbc3e503ca5264437eca40af` · tree `45703acd7ac66558ae1c5b0652dbec290c2beef3`
Observation cutoff: 2026-12-30T16:22:42Z UTC / 2026-12-31 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

OpenAI #7142 的 E2B close target 先等待此前 direct restore，再持有 restore generation；后来替换仍可使 cleanup target 失效。#7137 使 cleanup task 经 asyncio.wait 等待时不由取消 waiter 破坏 snapshot persistence 或 workspace deletion。

## 1｜Historical comparison / 证据增量

区别等待者取消、快照保管、工作空间清理和 provider 真实状态；未把昨天 replay 分组当作实际工具动作

## 2｜Claim boundary and next check / 声明边界

未调用 E2B、无外部快照、无失败后实测恢复或 provider 接收端回执

## 3｜Primary sources / 一手来源

- [openai/openai-agents-python @ 74fadfd](https://github.com/openai/openai-agents-python/commit/74fadfddfb430889a771badbd4539f309c97f907) · Git commit time 2026-12-30T15:30:05Z; exact diff read via connector
- [openai/openai-agents-python @ d3839c5](https://github.com/openai/openai-agents-python/commit/d3839c56bd38743dd704208509ad7b89472a211d) · Git commit time 2026-12-30T12:11:35Z; exact diff read via connector
