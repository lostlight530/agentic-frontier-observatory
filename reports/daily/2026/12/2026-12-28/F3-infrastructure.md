# F3｜基础设施

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `e8cd4c3f582cc4a02e689095dfb8364b3d3b58aa` · tree `c0c1c0ef9ace034e3d3aab3c9530e9b9c01b8edb` (non-truncated)
Cutoff: 2026-12-27T17:04:52Z UTC / 2026-12-28 01:04:52 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

Disposition: NEW_FIXED_SOURCE

## Observed evidence / 观察证据

PyTorch #199431 针对跨设备 scalar fill 修改 FakeTensor、Dynamo 和 Inductor；维持目的设备语义，拒绝 meta 标量 item 转换，对可能溢出的条件保留受检查回退；源码测试覆盖 CPU/加速器设备组合、溢出及编译结果设备一致性

## Interpretation, counterevidence and next observation / 判断与边界

代码结构与断言不证明具体GPU环境实际正确，未作硬件性能、延时或资源测量；后续需真实构建、测试设备及仪器数据

本轮仅固定源码/一手规范文档审查，不执行、部署或测试外部项目，不宣称相同来源重复读取为独立证据；源发布时间和实际观察时间分别登记，尚未接受的候选不得冒充主干结果

## Primary sources / 一手来源

- [PyTorch cross-device scalar fill](https://github.com/pytorch/pytorch/commit/dc515b271c32e2e143af67e148473f42ed225a8e) — 2026-12-27T16:01:57Z
