# F4｜智能体系统

[本日合成](../2026-12-23.md) · [分面索引](README.md)

Status: NEW_FIXED_SOURCE
Cutoff: 2026-12-23T04:20:10Z / 12:20:10 Asia/Shanghai

## 本轮直接观察

ADK #8812 response log 增加 model_output 中按序记录 text；最多保留 300 字符，超长附省略号，非文本只记类型；测试源覆盖顺序、裁切、非文本与单段文本

## 继承与限制

有损日志不能反向恢复原消息，不证明工具效果或用户授权；没有通过日志做完整审计的依据

## 一手来源

- [ADK #8812](https://github.com/google/adk-python/commit/f5bc04b6c885f55ff659cf16c4fb5a5b95a15537) · Git commit 2026-12-23T01:58:14Z
