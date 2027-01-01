# F3-infrastructure｜图捕获计划、硬件门与运行实证的区分

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `443c0b36989b145ac5c021257e9a357d311c964d`
Observation cutoff: 2027-01-01T16:02:09Z UTC / 2027-01-02 00:02:09 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

vLLM 537c0cb 在MRV2先匹配batch形状、准备capture plan，更新capture descriptor及释放后重用测试定义；c125c40 让各组件释放自己的CUDA graphs；2bd4b40 加入SM110编译/运行条件并把特定CTA能力限定SM100；025f09c ROCm group-aligned int4 W4A16 路径及fast-path gate；

## 1｜Historical comparison / 证据增量

相比Jan1 checkpoint完成/服务进程参数，本轮补充图捕获/组件释放及硬件选择；源码变化不是匹配负载性能；

## 2｜Claim boundary and next check / 声明边界

未运行GPU或ROCm/SM110、没有仪器、吞吐、成本、恢复或跨设备的独立验收；

## 3｜Primary sources / 一手来源

- [vllm-project/vllm @ 537c0cb](https://github.com/vllm-project/vllm/commit/537c0cbd2dfb611dcb7841b1380139688450a2fd) · Git commit time 2027-01-01T10:00:14Z; fixed diff retrieved and read
- [vllm-project/vllm @ c125c40](https://github.com/vllm-project/vllm/commit/c125c4055fccec87d4de4b8cc93a364bfeadae89) · Git commit time 2027-01-01T07:48:21Z; fixed diff retrieved and read
- [vllm-project/vllm @ 2bd4b40](https://github.com/vllm-project/vllm/commit/2bd4b40edc0d99aff90c8cb5eb1e98f8824eab68) · Git commit time 2027-01-01T08:11:45Z; fixed diff retrieved and read
- [vllm-project/vllm @ 025f09c](https://github.com/vllm-project/vllm/commit/025f09c99445b966ece85537938199e56268f4b4) · Git commit time 2027-01-01T14:46:17Z; fixed diff retrieved and read
