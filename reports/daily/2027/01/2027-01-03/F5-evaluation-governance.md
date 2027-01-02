# F5-evaluation-governance｜安全拒绝、测试输入与证据范围

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `a72eae99c3653eaae9c7652e829066c7992ef685`
Observation cutoff: 2027-01-02T16:05:18Z UTC / 2027-01-03 00:05:18 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

0e8c新增定向custom-router测试；vLLM aa7f测试启用mock supports_eplb并限定encoder profile max_num_seqs，这是测试适用条件变更，不证明真实策略或生产配置；PyTorch 006e的NaN初始化辅助检测旧momentum

## 1｜Historical comparison / 证据增量

由Jan2 CI证据保管继续区分测试前提、预期与实测验收

## 2｜Claim boundary and next check / 声明边界

无具名CI运行及外部复验报告，本轮未完成科学验证

## 3｜Primary sources / 一手来源

- [openai/openai-agents-python @ 0e8c](https://github.com/openai/openai-agents-python/commit/0e8c9b1396da6e8f6293bdc008b88e8be88a88ff) · Git commit time 2027-01-02T10:49:46Z; 2 changed-file diff records retrieved; source-only
- [vllm-project/vllm @ aa7f](https://github.com/vllm-project/vllm/commit/aa7f84ef5b918de7672c12fbad65de1cb1ef8917) · Git commit time 2027-01-02T14:55:45Z; 2 changed-file diff records retrieved; source-only
- [pytorch/pytorch @ 006e](https://github.com/pytorch/pytorch/commit/006e0ad394d69ff2864bf52deb8d203e8bfdf94b) · Git commit time 2027-01-02T14:08:23Z; 2 changed-file diff records retrieved; source-only
