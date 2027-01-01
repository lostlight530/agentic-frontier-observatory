# F2-models-algorithms｜停止序列输出边界的源级变化

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `443c0b36989b145ac5c021257e9a357d311c964d`
Observation cutoff: 2027-01-01T16:02:09Z UTC / 2027-01-02 00:02:09 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

Transformers bca8e2b 在 chat/completion 路径引入StopSequenceFilter，以候选停止词长度留待匹配片段，命中后截断、未命中生成结束时释放；Detokenizer区分普通文本与ReasoningText，包含流式/非流式路径；

## 1｜Historical comparison / 证据增量

相对Jan1 frequency penalty计数和缓存，本轮是更晚的固定提交，输出边界不是推理质量或采样成熟度；

## 2｜Claim boundary and next check / 声明边界

未运行模型或服务、未验证每种 tokenizer/流式边界或OpenAI API兼容；

## 3｜Primary sources / 一手来源

- [huggingface/transformers @ bca8e2b](https://github.com/huggingface/transformers/commit/bca8e2bce57fcb10b418a54c37b8585d35449c16) · Git commit time 2026-12-31T16:27:16Z; fixed diff retrieved and read
