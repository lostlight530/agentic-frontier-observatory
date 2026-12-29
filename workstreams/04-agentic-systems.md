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

## Source-bounded recovery objects / 恢复对象的证据边界

The following retained Special records were rechecked on November 27, 2026 according to their original metadata. Their event attribution dates are not the date of this documentary comparison

| Retained record | Object reported by issuer | Validation absent in original record |
| --- | --- | --- |
| [A2A JS v1.3.0](../reports/weekly/2026/2026-09-29-special-a2a-js-database-store-contract.md) · Sep 29 | Database-backed Task and push-notification stores, PR #756 | Database migration, fault injection, cross-SDK TCK, webhook idempotency |
| [A2A Python v1.2.3](../reports/weekly/2026/2026-10-19-special-a2a-python-lifecycle-cleanup.md) · Oct 19 | Push failure isolation, stream producer and ActiveTask cleanup; notes mark Oct 17, GitHub publication Oct 19 | SDK run, fault injection, cross-language consistency |
| [AgentCore V2](../reports/weekly/2026/2026-11-12-special-agentcore-v2-default-runtime.md) · Nov 12 | Default runtime for newly created runtimes and initialization snapshots; existing runtimes retain version until migration | Independent deployment, measured startup latency, migration of existing runtimes |
| [OpenAI Agents SDK v1.0.0-alpha.2](../reports/weekly/2026/2026-11-23-special-agents-sdk-alpha2-checkpoint-approval.md) · Nov 23 | Prerelease describes cross-worker session/pending approval recovery; reads RunState 1.22, writes 1.24; alpha.1 cannot read new snapshot | Package install, mixed-worker execution or concurrent-failure reproduction |

These are different published mechanism claims, not one measured recovery property. JS/Python SDK records concern distinct implementations within the A2A project; no cross-SDK interoperability is established. V2 initialization snapshot evidence does not establish durable task state; the approval prerelease's documented read/write version relation does not establish effects or completed migration. The four records remain source-bounded, and their original recheck date and no-run dispositions are preserved

四份历史材料分别对应存储、流及任务清理、初始化环境、检查点审批恢复；各自发布事件、证据日期和未执行验证范围独立保留，不从发布说明推断跨语言互操作、现有运行时迁移成功或实际效果完成，本次仅复核仓库保留的历史报告，未重新访问外部发行方或执行运行时
