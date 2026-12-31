# F3-infrastructure｜训练重存储断点与 Windows 进程启动

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `9e325b78588b6c622b386456c54877e8afbe3b65`
Observation cutoff: 2026-12-31T16:23:19Z UTC / 2027-01-01 00:23:19 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

Transformers #52513 在重写旧 checkpoint 之前删除 trainer state 完成标记，并在各 rank 保存模型与优化器等状态后同步才提交完成；测试定义构造回退重训、模型已改而优化器旧的混合状态，预期不能从中断 checkpoint 恢复。#51417 保存 api_server_count 并交给 Uvicorn workers 参数；源码注释针对 Windows 多进程共享监听 socket。vLLM #79334 的 XPU CI 调度差分在本轮读取，但这里仅记录具名调度变更，不据设备标签声称运行

## 1｜Historical comparison / 证据增量

Dec31 MPI 关注设备/进程适用前提；本轮进一步拆分训练 checkpoint 持久化身份和服务 worker 启动参数。文件存在与完整可恢复状态仍不同

## 2｜Claim boundary and next check / 声明边界

未运行训练、Windows 服务、GPU/XPU CI，无实际吞吐或恢复验收；源级测试预期与真实持久化结果分离

## 3｜Primary sources / 一手来源

- [huggingface/transformers @ f348378](https://github.com/huggingface/transformers/commit/f34837841fd49d919c6220bd285628225539c915) · Git commit time 2026-12-31T14:40:21Z; fixed diff retrieved and read
- [huggingface/transformers @ f85df66](https://github.com/huggingface/transformers/commit/f85df66b88b77e45e4f3771e465a4796b9e6070e) · Git commit time 2026-12-31T14:45:59Z; fixed diff retrieved and read
- [vllm-project/vllm @ a117150](https://github.com/vllm-project/vllm/commit/a1171507b8dcefa02f6d624dcf9aad34252d2b81) · Git commit time 2026-12-31T12:35:27Z; fixed diff retrieved and read
