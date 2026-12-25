# F3｜计算与基础设施

Status: CURRENT_FIXED_SOURCE_RECHECK
Observed: 2026-12-25T02:44:44Z UTC / Asia/Shanghai 2026-12-25
Source class: FACT / G2

## Observation / 观测
固定 PyTorch 6fa7c8ed05bb79014e3b4687d83e3d1be17bf375 的 CPU/CUDA 低精度损失反传差分仍为4文件、+138/-63，测试用同设备 float 参考一次舍入，MPS 失败标记保留；当前只是复核测试设计而非外部任务实测；EIM-1 原任务涉及芯片软件优化，公开回顾无匹配基础设施性能数据，不可与此修复比较

## Evidence / 证据
- [Primary source](https://github.com/pytorch/pytorch/commit/6fa7c8ed05bb79014e3b4687d83e3d1be17bf375)
- [Primary source](https://openai.com/index/surprising-agent-behavior-in-eim1/)

## Boundary / 边界
只读公开文档与项目源观察，既有对象复核、首次取得与来源发布时点分别记录；外部运行、独立复现实验 NOT_EXECUTED，无未证实的因果、部署或状态变化结论
