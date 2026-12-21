# F3｜基础设施

[本日合成](../2026-12-21.md) · [分面索引](README.md)

Status: MERGED_SOURCE
Cutoff: 2026-12-21T03:21:05Z / 11:21:05 Asia/Shanghai

## 本次可确认

SDK 在同一运行上下文共享成功的 ComputerTool 初始化. 新增用例涵盖等待方取消、创建方取消和清理

## 证据边界与下一步

源码及用例存在不等于任意运行环境都已独立消费；未获硬件或实际负载回执

## 精确证据

- [Agents SDK 单次初始化源码](https://github.com/openai/openai-agents-python/commit/b07ee0930a2a070d1cc4935478d049fd556e3b44)，合入 2026-12-21 02:04:38 UTC
