# F4｜智能体系统

[本日合成](../2026-12-21.md) · [分面索引](README.md)

Status: MERGED_SOURCE
Cutoff: 2026-12-21T03:21:05Z / 11:21:05 Asia/Shanghai

## 本次可确认

流结束事件后读取仍可能失败，已报告计量可保留而输出仍失败；MCP 歧义失败后的配置退避不会消除远端工具实际上已经执行的可能

## 证据边界与下一步

不把重试延迟或新会话当作外部幂等或 effect receipt；没有执行外部工具

## 精确证据

- [Agents SDK 流错误计量源码](https://github.com/openai/openai-agents-python/commit/8e4f9c5542e32eef17f4cf7a2ac9e19eff3fd44c)，合入 2026-12-20 19:15:10 UTC
- [Agents SDK MCP 重试源码](https://github.com/openai/openai-agents-python/commit/dc5035536fd64e1c4ee17f7faa31cf1ec02ea506)，合入 2026-12-20 21:25:53 UTC
