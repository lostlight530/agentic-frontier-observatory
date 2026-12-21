# F2｜模型与算法

[本日合成](../2026-12-21.md) · [分面索引](README.md)

Status: NO_NEW_MODEL_RESULT
Cutoff: 2026-12-21T03:21:05Z / 11:21:05 Asia/Shanghai

## 本次可确认

流式错误处理能保留已报告的用量，但没有为缺失 token 估值；本次没有新模型效果证据

## 证据边界与下一步

不从 usage 或 SDK 行为推导模型质量或性能

## 精确证据

- [Agents SDK 流错误计量源码](https://github.com/openai/openai-agents-python/commit/8e4f9c5542e32eef17f4cf7a2ac9e19eff3fd44c)，合入 2026-12-20 19:15:10 UTC
