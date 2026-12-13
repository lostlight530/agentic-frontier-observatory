# 2026-12-13 — Compute / Chips / Data / Infrastructure

Producer: Relay / HUMAN_REQUESTED_MANUAL; source read cutoff 2026-12-13T12:25:27Z / 20:25:27+08:00; pinned pre-collection repository base `77df1cec70cc6f950f540418c900a6a6ae60c542`
证据类型：`EXTERNAL_CLAIM`

## Observation / 可证实内容

按发布方目录的区域栏目读取 Qwen4-35B-A3B，而不是将部署栏目当作实测地区；桌面 release 的安装资产有平台名、字节和发布方哈希元数据

## Evidence boundary / 不支持的结论

未测实际可用区、推理吞吐、安装签名或分发包运行结果

## Sources / 来源

- **ALI-MODEL** [来源](https://docs.bailian.console.aliyun.com/en/model-studio/newly-released-models)：发布方的动态模型目录；读取同一模型名的区域栏目和托管目录文字，未独立登录或调用 API
- **LOB-ASSET** [来源](https://api.github.com/repos/netease-youdao/LobsterAI/releases/478320927/assets)：同 GitHub Release 所属资产；响应中的三份安装程序与 SHA256SUMS 是上传元数据，未下载或验签

[回到当日集成报告](../2026-12-13.md)
