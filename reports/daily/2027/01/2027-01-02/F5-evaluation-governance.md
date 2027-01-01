# F5-evaluation-governance｜发布动作、验证保管与测试定义

Producer: HUMAN_REQUESTED_MANUAL
Pinned main: `443c0b36989b145ac5c021257e9a357d311c964d`
Observation cutoff: 2027-01-01T16:02:09Z UTC / 2027-01-02 00:02:09 Asia/Shanghai
Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY

## 0｜Evidence and finding / 证据及发现

PyTorch 8ff5e9a revert Linux wheel上传前build attestation验证的变更，差分移除对应生成CI配置及action路径；不能推断全体wheel签名失效；OpenAI SDK b1a4481、ecf0439、4ab262d 主要CI pin维护，并有测试输入fixture名称调整；固定差分不代表新的成功执行；

## 1｜Historical comparison / 证据增量

由Jan1评价输入隔离继续区分发布工作流保管、配置与真正验收，非统一安全认证；

## 2｜Claim boundary and next check / 声明边界

未取得具名wheel下载、签名验证、CI execution receipt、独立用户授权/revocation或外部安全审计；

## 3｜Primary sources / 一手来源

- [pytorch/pytorch @ 8ff5e9a](https://github.com/pytorch/pytorch/commit/8ff5e9af377aec81921706ff342941759a8f09af) · Git commit time 2027-01-01T12:41:08Z; fixed diff retrieved and read
- [openai/openai-agents-python @ b1a4481](https://github.com/openai/openai-agents-python/commit/b1a448196450e030f3c6563ae7c8fba517c1971b) · Git commit time 2027-01-01T05:50:48Z; fixed diff retrieved and read
- [openai/openai-agents-python @ ecf0439](https://github.com/openai/openai-agents-python/commit/ecf0439a7e1eac135f79602dc237b77cbb64c51b) · Git commit time 2027-01-01T05:48:24Z; fixed diff retrieved and read
- [openai/openai-agents-python @ 4ab262d](https://github.com/openai/openai-agents-python/commit/4ab262d37c332d46cf1cda7a632eeb2a580fdbcd) · Git commit time 2027-01-01T05:47:36Z; fixed diff retrieved and read
