# F3-infrastructure｜MPI 测试的设备适用性

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `77ce010b0e692f1ecbc3e503ca5264437eca40af` · tree `45703acd7ac66558ae1c5b0652dbec290c2beef3`
Observation cutoff: 2026-12-30T16:22:42Z UTC / 2026-12-31 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

PyTorch #209933 新增 MPI 测试，c10d MPI 不可用时跳过，world_size<2 不满足；加速设备用例需要每 rank 对应设备与 CUDA-aware MPI 支持，源代码还处理同步。

## 1｜Historical comparison / 证据增量

昨天 CUDA stream/mempool 归属仍是资源边界；今次可用性和测试覆盖先决条件独立于实际设备性能

## 2｜Claim boundary and next check / 声明边界

源代码测试定义不代表测试通过、真实 MPI 集群容量或训练吞吐

## 3｜Primary sources / 一手来源

- [pytorch/pytorch @ 5a95e36](https://github.com/pytorch/pytorch/commit/5a95e36f3cac03dd76bd13ba310059abf9d573ea) · Git commit time 2026-12-30T15:52:16Z; exact diff read via connector
