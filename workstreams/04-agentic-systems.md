> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `WORKSTREAM DEFINITION`
> - **Role:** Durable responsibility contract for **Agents, Runtimes, Harnesses, and Protocols**
> - **Authority:** Current workstream-scope authority for model/harness/runtime/protocol/identity/authorization/task-state/recovery layers and their exact boundaries
> - **Current meaning:** This file defines the stable analytical layer named above. Findings remain proposition-, version-, date-, system/configuration-, population- and maturity-bounded; the workstream itself is not a source or a periodic research result
> - **Evidence boundary:** discovery != identity != credential != authority; authorization != successful invocation; runtime stop != rollback; protocol publication != operational maturity. Multiple pages or workstreams sharing one upstream lineage do not create independent corroboration
> - **Cross-document relation:** `SCOPE.md` owns overall coverage; `TAXONOMY.md` owns normalization; `METHODOLOGY.md` owns source/date/status/correction discipline; `SOURCE_REGISTRY.md` owns admitted recurring source identities; F7 cannot strengthen F1–F6 evidence by synthesis alone
> - **Update trigger:** Update only when this durable workstream responsibility, comparison layer, handoff contract or analytical boundary materially changes
> - **Preservation rule:** Time-scoped observations belong in periodic reports. This file remains a non-periodic research contract and is not rewritten merely because a new Daily/Weekly/Monthly result appears

# F4｜Agents, Runtimes, Harnesses, and Protocols / 智能体、运行时、Harness 与协议

F4 owns the observatory's agentic-systems surface: tool use, memory, sandboxes, computer use, orchestration, durable tasks, recovery, MCP, A2A and related protocols, discovery, identity, credentials, authorization, delegation, consent, revocation, and long-horizon execution.

## Core questions

- What exact layer is being described: model, harness, runtime, protocol, identity system, authorization layer, task service, or application?
- Who can discover whom, identify whom, authenticate whom, authorize what, and revoke what?
- Does the mechanism describe a declaration/interface, or an executed/observed effect?
- Which state is durable, who owns it, and what survives process/session/task boundaries?
- What are the stop, cancellation, rollback, retry, recovery, and compensation semantics?
- Which claims are protocol requirements versus implementation choices or deployment policy?

## Preferred evidence

Prefer official protocol/specification text, maintainers' release material, versioned SDK/runtime documentation, source repositories, security models, and named production/implementation evidence. Independent security/evaluation research strengthens deployment-risk claims when its system assumptions match.

## Agentic boundary vocabulary

```text
capability != deployability
discovery != identity != credential != authority
authorization decision != successful invocation
protocol consent != organizational approval
request accepted != task completed
runtime stop != rollback
termination != remediation
state continuity != authority continuity
task reference != task authority
```

A protocol version can establish protocol semantics. It does not prove every SDK, runtime, application, or deployment has implemented that version correctly.

## Interoperability discipline

MCP, A2A, identity/auth standards, task protocols, payment/commerce layers, and vendor runtimes may be complementary, overlapping, or independent. Do not invent a universal stack ordering without primary support.

A compatibility claim should name both sides, relevant versions, directionality, required extensions/profile, and the evidence showing actual interoperability.

## Handoff to F7

F4 contributes the exact system/protocol/version, layer, maturity state, identity/authority model, state/recovery semantics, implementation/deployment evidence, conflicts, and explicit non-claims.

F4 does not infer security, autonomy, operational maturity, or real-world adoption merely from a protocol/specification existing.

## Runtime and authorization proof ladder

Analyze a claimed agent capability along independently evidenced steps: `interface_declared -> implementation_located -> configured_execution_observed -> effect_verified -> recovery_verified -> deployment_observed`. Steps cannot be inferred merely from prior steps; some implementations intentionally omit effects or recovery. A valid multi-party interoperability claim needs both endpoint versions, direction, extensions, authority context, transport conditions and a recorded exchange.

A durable-task claim should name persistent task/store identity, what survives process restart, retry/idempotency semantics at the external effect sink, approval freshness and eventual completion predicate. A request acknowledgement alone supports only acceptance. **Counterexample:** a restarted agent recovers its task ID while its previous external tool action has an unknown outcome. State continuity is present, yet safe continuation remains unresolved until the effect can be reconciled and current permission checked.

Keep tool availability distinct from authorization to the resolved target, and runtime cancellation distinct from compensation of completed effects. This contract intentionally does not claim the observatory itself ran any endpoint.

## Source-derived interoperability scenarios / 可证伪互操作场景

The [F4 runtime and protocol evidence cases](./evidence-cases/F4_AGENT_RUNTIME_INTEROP.md) specify concrete negative fixtures for discovery versus authorization, protocol handshake versus durable task state, effect-side idempotency, task cancellation versus compensation, version skew and source-repeated agreement

They are bounded **research methods**, not claims of observed current vendor behavior, future source/endpoint checks must retain revision-matched traces

## Historical mechanism crosswalk / 历史机制比较：不同恢复对象

A release can improve one recovery surface while leaving another untouched. Four archived Special studies expose different failure domains; a single "durable execution" score would conceal the differences

| Historical evidence (original observation boundary retained) | Recovery object | Support from the record | Separate evidence needed |
| --- | --- | --- | --- |
| [A2A JS 1.3.0, 2026-09-29](../reports/weekly/2026/2026-09-29-special-a2a-js-database-store-contract.md) | Database-backed task and push stores | SDK release notes identify storage implementations | Store transaction identity, crash/restart trace, external effect status |
| [A2A Python 1.2.3, 2026-10-19](../reports/weekly/2026/2026-10-19-special-a2a-python-lifecycle-cleanup.md) | Stream producer, active task and push failure isolation | Release notes identify lifecycle cleanup changes | Cleanup versus pending effect/notification receipts; cross-SDK exchange |
| [AgentCore Runtime V2, 2026-11-12](../reports/weekly/2026/2026-11-12-special-agentcore-v2-default-runtime.md) | Initialized runtime snapshot | Publisher describes default runtime and initialization snapshots | Per-task identity, runtime version, restart state and unresolved effects |
| [Agents SDK alpha.2, 2026-11-23](../reports/weekly/2026/2026-11-23-special-agents-sdk-alpha2-checkpoint-approval.md) | RunState serialization and pending approval | Prerelease describes cross-worker recovery and asymmetric compatibility | Reader/writer version, restored decision scope/expiry, effect receipt and mixed-version failure trace |

A snapshot may restart code without restoring task state; a task store may restore a pending write without knowing whether the external effect already committed; a restored approval object may have expired. Two independent SDK release notes are not a two-party interoperability trial, and the same producer's separate feature announcements are not independent measurements

For comparison, retain `(runtime image/config, task/store identity, serialization reader+writer versions, approval decision+scope+expiry, effect operation id+sink receipt, delivery acknowledgement)`. Record continuity for each component; do not replace an unavailable component with a peer component's success. If a writer emits a new schema and an older worker cannot read it, the permissible conclusion is migration incompatibility, not proof of lost production data. If approval survives but the effect receipt does not, the task is unresolved until the authoritative sink can be reconciled

**中文｜方法增量**：初始化环境快照、任务持久化、流生命周期清理、检查点和审批恢复是不同的技术对象；同一个系统可在某个层次保持连续，同时在另一层失去证据；比较必须保留运行时版本和配置、任务及存储身份、序列化读写版本、授权有效性、效果端操作身份及确认记录；不能用冷启动耗时评价任务恢复正确性，不能把 SDK 清理修复与另一语言的持久化特性合并成跨语言互操作结论

若任务恢复而授权过期，状态连续性成立但继续执行待重新授权；若授权恢复而效果未知，应等待目标系统证据，不能从审批对象推出操作已完成；四份历史 Special 的证据时间、版本与原始结论不变，本节是可复用的比较方法，并非外部观察、测试、周报或历史补记

**Evidence boundary:** retained records read at this repository baseline; external sources not freshly queried, endpoints not run, migration/interoperability tests `NOT_EXECUTED`
