# F3-infrastructure｜张量布局、分布式查询复制边界

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `a72eae99c3653eaae9c7652e829066c7992ef685`
Observation cutoff: 2027-01-02T16:05:18Z UTC / 2027-01-03 00:05:18 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

PyTorch 2d1f先freeze MPS FlexAttention query/key/value及块索引再读取布局，测试定义含transpose producers；ead6避免old_scale_v为1的冗余乘法。vLLM 2775 test定义创建固定seed小型DeepseekV2，比较DCP/TP两种q_proj复制方案；aa7f仅修正两处CI fixture

## 1｜Historical comparison / 证据增量

Jan2 late prefill容量边界；今次并行配置与布局，非真实服务性能

## 2｜Claim boundary and next check / 声明边界

无GPU/MPS实测、吞吐或模型等价覆盖；未运行测试

## 3｜Primary sources / 一手来源

- [pytorch/pytorch @ 2d1f](https://github.com/pytorch/pytorch/commit/2d1f4c11f869cbc6e25fd47cdb22af9aea6b750a) · Git commit time 2027-01-02T09:00:53Z; 2 changed-file diff records retrieved; source-only
- [pytorch/pytorch @ ead6](https://github.com/pytorch/pytorch/commit/ead6c3ecdeb590188930cd63301d82e4cbd96911) · Git commit time 2027-01-02T12:29:31Z; 1 changed-file diff records retrieved; source-only
- [vllm-project/vllm @ 2775](https://github.com/vllm-project/vllm/commit/27751e623372a550b4d0f11d5a7e7760ec22fa28) · Git commit time 2027-01-02T15:44:25Z; 12 changed-file diff records retrieved; source-only
- [vllm-project/vllm @ aa7f](https://github.com/vllm-project/vllm/commit/aa7f84ef5b918de7672c12fbad65de1cb1ef8917) · Git commit time 2027-01-02T14:55:45Z; 2 changed-file diff records retrieved; source-only
