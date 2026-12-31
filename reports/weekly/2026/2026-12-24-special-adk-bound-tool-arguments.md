# 2026-12-24 Global Special — ADK FunctionTool：预绑定参数与模型可控制的调用边界

- Repository: lostlight530/agentic-frontier-observatory
- Special ID: GLOBAL-S-20261224-adk-bound-tool-arguments
- Record type: POST_HOC_SPECIAL_EVENT_RECONCILIATION / NON_CANONICAL_RESEARCH
- Primary research month: 2026-12
- Actual source recheck: 2026-12-31 Asia/Shanghai; fixed GitHub commit metadata and diff
- Canonical week: [2026-W52](./2026-W52.md); month: [2026-12](../../monthly/2026/2026-12.md)
- Original Native Daily credit: 0

## 1｜问题：签名可见性不等于调用权限

宿主用 functools.partial 固定租户、配置或操作目标后，模型工具声明是否仍然暴露该参数决定了模型输入能够改变什么。过去若 partial keyword 被解释为默认值而不是已绑定宿主配置，模型可能将它覆盖。12月24日固定提交将这类参数移出声明，并过滤模型发来的同名数据

区分两类需求：允许模型更改的函数默认值与宿主预先绑定的关键字。修复改变的是后一类参数的访问边界，不能把这个小范围签名行为外推为完整授权系统或所有工具的隔离模式

## 2｜实际源码和兼容影响

`src/google/adk/utils/_callable_utils.py` 扩展 callable signature chain 解包，用于识别 partial 和已绑定 keyword；`function_tool.py` 使用实际解析结果控制可见声明；`_automatic_function_calling_util.py` 配合过滤输入参数

原提交说明明确两条迁移边界：若需要模型覆盖默认值，默认值应该留在函数本身而不是 partial；可调用的 `require_confirmation` 只会收到模型可以传入的参数，因此若以前读取固定绑定参数，应改为以可暴露参数为输入或适配 `**kwargs`

测试源 `tests/unittests/tools/test_function_tool.py` 同时覆盖工具声明、模型参数覆盖过滤和 confirmation 参数范围。这是接口及参数绑定语义检查；不存在由这些测试源码直接证明资源访问许可、外部执行授权和用户认领的证据

## 3｜实际应用的验收模型

设宿主固定 tenant_id、模型只提供 query 和分页字段。对照正常请求与附加同名 tenant_id 的请求，分别检查 Tool schema、实际函数接收值、确认回调收到的参数以及服务端最终鉴权。工具 schema 不暴露字段只能证明一个入口被收窄；服务端仍需核对身份与权限，不能信任客户侧字段过滤作为唯一控制

结论是绑定、可见性、确认和资源侧执行四个不同的位置。本篇不改12月24日原始日报或 IETF 当前状态，以固定补丁解释已存在的技术边界。

## Original source references / 原始来源与日期

- [google/adk-python @ 671d971](https://github.com/google/adk-python/commit/671d97114bdfded7ce34af99e0723f841a47d67c) — `671d97114bdfded7ce34af99e0723f841a47d67c`；Git提交记录 `2026-12-24T00:14:26Z` UTC / 2026-12-24 08:14:26 Asia/Shanghai；fix: keep partial keyword arguments away from the model

## Repository relations / 既有观察

[Dec24 integrated Daily](../../daily/2026/12/2026-12-24.md) 是既有日期观察的定位入口；本篇研究时间为12月31日，原报告与源发布时间分别保留
