# F3｜计算与基础设施

Status: NEW_FIXED_SOURCE
Observed: 2026-12-24T04:28:50.724Z UTC / Asia/Shanghai 2026-12-24
Source class: FACT / G2

## Observation / 观测
PyTorch 6fa7c8ed05bb79014e3b4687d83e3d1be17bf375，2026-12-23T17:19:25Z（Dec24 01:19:25 CST），修正 CPU/CUDA reduced-precision loss backward 的归一化标量精度；半精度下大分母可能下溢，补充以 float reference 一次舍入为对照的设备测试源，MPS预期失败单独保留；代码和测试设计可核查，不等于本观察站实测或所有设备执行回执

## Evidence / 证据
- [Primary source](https://github.com/pytorch/pytorch/commit/6fa7c8ed05bb79014e3b4687d83e3d1be17bf375)

## Boundary / 边界
Repository/source document observation only, not independent runtime execution; no causal claim or unobserved transition
