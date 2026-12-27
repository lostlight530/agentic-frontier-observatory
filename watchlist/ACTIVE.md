# Active Watchlist / 活跃观察清单

## 2026-12-27｜Scoped forward reading / 有界后继阅读

- The [Source Registry](../SOURCE_REGISTRY.md) now distinguishes the IETF individual draft's adoption-candidate history from the WG document family. WG `-01` remains the current visible revision; this is an identity/status recheck, not a new revision or implementation result
- Retain G-W07/G-W14/G-W50/G-W73 at their earlier OPEN research scope. This scoped note is not a full watchlist census, hypothesis settlement, or new watch ID
- 中文：保留 11 月及 12 月各有日期的原观察与未决状态；本次不增加观察编号或宣称互操作、授权、恢复及效果已验证

## 2026-12-01｜Current bounded follow-up
- G-W07/G-W14/G-W50/G-W73 remain OPEN at their existing question scope；SDK v0.26.1 release and IETF successor metadata do not close conformance, authority/revocation or effect-recovery questions
- Recheck exact accepted/released code against independent runtime receipts; archive old draft identity but follow WG successor for current document status
- Same-source repeats are coverage, not independent strengthening；no duplicate watch identity created


- 2026-11-25 10:20:00 Asia/Shanghai current successor: IETF Agentic AI Use Cases and Requirements draft-07 (published 11-02, first observed 11-25) explicitly specifies credential validity, revoked-credential signaling, delegation-chain revocation, dialog resume validation and fail-closed behavior; it remains an Informational Active Internet-Draft, not an IETF standard. OpenAI Agents SDK v1.0.0-alpha.2 documents cross-worker resumable session/pending-approval restore, but partial external effects require reconciliation and the 250ms cancellation cleanup window does not guarantee long-tool termination; ADK Python v2.15.1 fixes a RemoteA2aAgent streamed-output persistence edge. W48-H1 and H3 are STRENGTHENED BUT OPEN; H2/H4 remain OPEN; G-W07/G-W50 remain open for actual traces, G-W14 still needs implementation/incident evidence


- 2026-11-18 17:40:21 Asia/Shanghai late evidence successor：first-party Poppy [#200](https://github.com/personal-agent-protocol/personal-agent-protocol/commit/656185321142da654fc255da5a9be6ef87c9de89) Git 2026-11-16T10:25:05Z changes three Demo protocol-version labels in demos.mdx (Cliffside Retail→1.0, Poppy Demo Agent→0.4, Print with Poppy→0.4)；issuer documentation, not three independent conformance/adoption proofs；original Nov16 Native run is operator-reported but Daily not retained；G-W73, W47-1..4 OPEN

- 2026-11-18 05:02:42 Asia/Shanghai first observed issuer Git #201 a1deeab03c519b0597df4e060fe20bc16d41c31e：Poppy 1.1 NEWEST_DRAFT and 1.0 LATEST_PUBLISHED；default docs/kit route logic follows latest published, not draft；G-W73 and W47-1..4 still OPEN for independent multi-company authority/revocation/conformance, durable effects and recovery

- 2026-11-15 2026-11-15 14:38:36 Asia/Shanghai Poppy 1.0 current publisher status: version manifest at `85b41ff27e8f6a098d06b71f14d83b1513c728a5` declares published 2026-11-14; git commit 2026-11-14T15:12:25Z；G-W73 OPEN for independent cross-company identity/authority/revocation/conformance and external-effect recovery，older Draft observations remain point-in-time

- 2026-11-12 18:53:37 Asia/Shanghai current successor: MCP official servers v2.4.0 released 2026-11-11 and first observed here Nov12，issuer claims tool invocation/filesystem/git/fetch hardening，runtime trust and durable-effect/recovery remain unvalidated，G-W07/G-W14 and W46 H46-3 remain OPEN

- 2026-11-11 current successor: Poppy publisher version manifest now records 0.4 published=2026-11-10，Changelog labels 1.0 Release Candidate，publishing commit observed in Git on 2026-11-11，G-W73 version-status milestone observed but independent cross-company conformance, authority, revocation and external-effect recovery remain OPEN；no backdating of older Draft cuts


- 2026-11-09 current successor: Poppy 0.4 source main advanced three commits and 46 files while remaining Draft; Agent Substrate v1.0.0 is released and CNCF currently lists Sandbox; BioBasicsBench and Arete-27B add issuer-side research artifacts; no independent conformance or external-effect recovery observed

- 2026-11-08 current successor: Poppy 0.4 remains draft with fresh source updates; NIST older tenets, Tencent Hy4 and Xinhua media co-build first observed today, none establish portable conformance

- 2026-11-05 current-state successor: Poppy 0.3 发行方版本元数据已标记 published=2026-11-04，Git 证据提交于 2026-11-05T00:09:43Z，0.4 Draft；G-W73 的跨提供者 conformance、effect/recovery 仍 OPEN

Historical checkpoint — Updated: **2026-11-25 · IETF draft-07 and resumable SDK release evidence; W48-H1/H3 STRENGTHENED BUT OPEN**

> Historical `W35 PRIORITY`, `W36 PRIORITY` and the retained W38 active shortlist below are provenance of earlier research pressure, not an automatically promoted W40 ranking. The 2026-09-30 W40 calibration is appended explicitly rather than silently rewriting historical priorities.

| ID | Question / 问题 | Status | Next evidence |
|---|---|---|---|
| G-W01 | How quickly do MCP implementations converge on the 2026-07-28 specification? | OPEN | SDK releases and production adoption |
| G-W02 | Does A2A 1.x produce cross-vendor conformance evidence? | OPEN | TCK and interoperability events |
| G-W03 | Which identity and authorization model becomes reusable across agent ecosystems? | **STRENGTHENED / implementation-use-case planned / open** | Inspectable NIST Build 3 implementation artifacts, draft project description, identity/authorization architecture, reusable crosswalks and demonstration results |
| G-W04 | Can benchmarks measure long-horizon recovery and authority boundaries? | OPEN | Public methods |
| G-W05 | How do DNS-AID, registries, MCP, A2A and ARD compose? | OPEN | Crosswalks and deployments |
| G-W06 | Which harness layers become standardized versus model-native? | OPEN | Runtime and model APIs |
| G-W07 | Can observability reconstruct delegation, revocation and recovery? | **STRONGLY STRENGTHENED / open** | Original-task → recovery-task correlation |
| G-W08 | Are standalone agent surfaces being absorbed into core AI products? | **DURABLE TREND / monitor** | Product transitions |
| G-W09 | Can enterprise authorization span browser actions, MCP, A2A, cloud IAM and human approvals? | **STRENGTHENED / open** | Cross-system demonstrations |
| G-W10 | Can ARD, DNS-AID, A2A Agent Cards and registries compose without collapsing policy boundaries? | OPEN | Federation tests |
| G-W11 | Can discovery expose authority and provenance before invocation? | OPEN | Signed metadata |
| G-W12 | Can first-class agent identities remain accountable across cloud and protocol boundaries? | **STRENGTHENED / open** | Portable attestation and crosswalks |
| G-W13 | How should sponsor, owner and delegator relationships be represented across open protocols? | OPEN | Standards and governance guidance |
| G-W14 | Can revocation propagate across delegated subagents and external tools? | **OPEN / W35 PRIORITY** | Lifecycle and incident evidence |
| G-W15 | Can cloud agent identity map to Web Bot Auth request identity without creating a second disconnected identity namespace? | OPEN | Provider mappings, key binding, protocol profiles |
| G-W16 | How is end-user delegation represented alongside service-level signed agent traffic? | OPEN | Privacy-preserving delegation and authorization evidence |
| G-W17 | Do Web Bot Auth drafts converge into a stable standard implemented consistently across providers? | OPEN | IETF revisions and conformance evidence |
| G-W18 | Can key rotation and revocation reach origins quickly enough for incident response? | **OPEN / W35 PRIORITY** | Operational key lifecycle evidence |
| G-W19 | Does draft → publish become a stable execution boundary for shared Agents? | **DURABLE / monitor** | Rollback and incident evidence |
| G-W20 | How do end-user and agent-owned connections preserve downstream accountability? | OPEN | Identity mapping and audit evidence |
| G-W21 | Can write approval, action constraints and data-return governance be composed without blind spots? | **STRENGTHENED / open** | Product controls, security guidance and incidents |
| G-W22 | Do schedule, API, Slack and IDE triggers preserve the same authority envelope? | OPEN | Cross-channel execution evidence |
| G-W23 | Can owner/sponsor accountability survive agent handoff, employee departure and autonomous execution? | **STRENGTHENED / open** | Lifecycle workflows and production cases |
| G-W24 | Can vendor-local workspace governance map to MCP/A2A/Web trust primitives? | **OPEN / W35 PRIORITY** | Formal mappings and cross-platform demonstrations |
| G-W25 | Can session evidence identify the exact published Agent definition and policy version that executed? | OPEN | Version IDs in telemetry, replay and incident tooling |
| G-W26 | Can runtime traces distinguish end-user, Agent-owned, delegated and service identities? | OPEN | Identity fields and cross-system correlation |
| G-W27 | Can MCP/A2A calls preserve correlation IDs across Agent and tool boundaries? | **STRENGTHENED / open** | Recovery-task linkage and trace-context mappings |
| G-W28 | Can failed or risky sessions drive auditable revocation or policy changes? | **STRENGTHENED / open** | Incident-to-policy workflows |
| G-W29 | What retention and privacy boundaries apply to prompt / response / tool-call telemetry? | OPEN | Enterprise controls, privacy guidance and retention settings |
| G-W30 | Do vendors converge on a portable Agent session evidence schema? | OPEN | Cross-platform schemas, standards or conformance work |
| G-W31 | Can durable artifacts identify the exact Agent session and human initiator that produced them? | **STRENGTHENED / open** | Session-to-artifact linkage across products |
| G-W32 | Can one correlation ID span session, MCP/A2A calls, commit, PR, review and audit events? | **OPEN / W35 PRIORITY** | Trace-context mappings and implementations |
| G-W33 | Can Agent definition and policy versions be reconstructed from a later commit or PR? | OPEN | Provenance metadata and replay tooling |
| G-W34 | Can subagent contributions remain attributable inside one final artifact? | OPEN | Nested provenance and delegation traces |
| G-W35 | Can non-code Agents attach equivalent provenance to documents, tickets, CRM changes and infrastructure updates? | OPEN | Durable business-artifact examples |
| G-W36 | Do review failures and check failures feed back into Agent policy or definition changes? | OPEN | Closed-loop incident and policy evidence |
| G-W37 | Can a build attestation preserve the exact Agent session, initiator and reviewed PR that produced its source commit? | **STRENGTHENED / open** | Custom predicates, provenance mappings, production examples |
| G-W38 | Can artifact attestations carry Agent identity or delegated-authority metadata without overloading build provenance? | **OPEN / W35 PRIORITY** | Provenance schemas and policy profiles |
| G-W39 | How are Agent-generated artifacts revoked, rebuilt and re-attested after a security or policy incident? | **STRENGTHENED / open** | Attestation deletion, rebuild and runtime propagation evidence |
| G-W40 | Can deployment systems enforce both valid attestation and separate Agent-specific authorization policy? | **STRENGTHENED / open** | Admission policies combining provenance and authority evidence |
| G-W41 | Do non-code Agent outputs gain equivalent cryptographic provenance primitives? | OPEN | Document, dataset, ticket and infrastructure attestations |
| G-W42 | Does open Sigstore/SLSA provenance become a bridge from vendor-local Agent governance to cross-platform evidence portability? | **STRENGTHENED / open** | Cross-vendor Agent provenance mappings and conformance |
| G-W43 | Can an admission controller verify Agent-session or sponsor metadata in addition to ordinary build provenance? | OPEN | Custom predicates, policy examples and deployments |
| G-W44 | Can one policy decision correlate Agent definition, session, reviewed source, artifact digest and runtime workload? | **OPEN / W35 PRIORITY** | End-to-end correlation IDs and evidence graphs |
| G-W45 | How are policy exceptions represented, approved, expired and audited without becoming a permanent bypass? | **OPEN / W38 PRIORITY** | Exception workflows and incident evidence |
| G-W46 | Does attestation deletion or revocation automatically stop already-running or cached workloads? | **OPEN / W35 PRIORITY** | Runtime revocation and re-admission implementations |
| G-W47 | Can OPA / Sigstore / cloud admission systems converge on portable Agent-specific provenance profiles? | OPEN | Shared schemas and cross-platform policy packs |
| G-W48 | Can non-code Agent outputs be subject to an equivalent machine-enforced admission / publication gate? | OPEN | Document, dataset, ticket and infrastructure examples |
| G-W49 | Can continuous runtime policy evaluation consume Agent-specific identity, delegation and risk state rather than only workload/user state? | **STRENGTHENED / W38 PRIORITY** | Agent-specific continuous-authorization implementations and schemas |
| G-W50 | Which enforcement point can actually limit or terminate a running Agent session after trust changes? | **STRONGLY STRENGTHENED / open** | Need policy-to-stop propagation evidence |
| G-W51 | Can artifact provenance be correlated with SPIFFE-style live workload identity without collapsing their semantics? | **NEW / W35 PRIORITY** | Provenance-to-workload mappings and deployment examples |
| G-W52 | Do short-lived workload credentials reduce Agent incident blast radius without masking stale delegated authority? | **NEW / W35 PRIORITY** | Rotation and authorization-lifecycle evidence |
| G-W53 | Can break-glass Agent exceptions carry owner, scope, reason, expiry and audit evidence end to end? | **OPEN / W38 PRIORITY** | Exception schemas, temporary access workflows and incidents |
| G-W54 | Do non-code Agent outputs gain publication, admission, supersession and revocation primitives? | **STRENGTHENED / open** | Need withdrawal / supersession / compensation implementations |
| G-W55 | Can one incident correlation chain span Agent definition, identity, session, tool calls, artifact and runtime state? | **STRONGLY STRENGTHENED / open** | Add original-task and recovery-task relations |
| G-W56 | Can resource-side token denial reliably trigger Agent-runtime cancellation or safe degradation rather than repeated failure loops? | **STRONGLY STRENGTHENED / open** | Need automatic denial-to-stop linkage |
| G-W57 | Can CAE-style claims challenges preserve user delegation and Agent identity semantics across MCP, A2A and third-party SaaS resources? | **NEW / W35 PRIORITY** | Cross-protocol claims / authorization mappings and pilots |
| G-W58 | What happens to unsupported resources when the issuer revokes trust but no continuous-evaluation channel exists? | **NEW / W35 PRIORITY** | Mixed-resource incident evidence, token-lifetime and fallback policies |
| G-W59 | Can identity-risk, policy or CAE events automatically invoke a runtime `stop` / `cancel` primitive with an auditable reason and correlation ID? | **STRENGTHENED / open** | Need automated policy bridge |
| G-W60 | What durable side effects remain after Agent session stop, and how are they rolled back, superseded or remediated? | **OPEN / W38 PRIORITY** | Agent Substrate actor snapshots preserve runtime state, not external effects; require portable effect ledger, idempotency, rollback/compensation and accepted completion evidence |
| G-W61 | Do stop / cancel / suspend / resume semantics converge across Agent runtimes or remain vendor-local? | **STRONGLY STRENGTHENED / open** | A2A/MCP lifecycle plus Agent Substrate v1.0 actor snapshot and suspend/resume; require cross-runtime cancellation, snapshot lineage, node-loss restore, fresh identity and external-effect traces |
| G-W62 | Can a runtime stop enumerate every retained local state and external durable side effect before incident closure? | **NEW / W35 PRIORITY** | Residual-state inventories, transaction logs and incident tooling |
| G-W63 | Can remediation actions carry the original incident/session correlation ID, owner, reason and completion evidence? | **OPEN / W38 PRIORITY** | Portable remediation and completion-evidence schemas |
| G-W64 | Does Agent resume require fresh identity, delegation, policy and risk evaluation rather than blindly restoring preserved state? | **STRONGLY STRENGTHENED / open** | Agent Substrate documents SPIFFE actor identity and snapshot restore; require evidence that resume obtains fresh identity, revalidates delegation/policy/risk and does not inherit stale credentials |
| G-W65 | Can in-flight tool calls be fenced or cancelled before session stop while preserving which effects committed? | **NEW / W35 PRIORITY** | Tool-call cancellation, transactional boundaries and remote-tool evidence |
| G-W66 | What are the portable equivalents of revert / compensate / withdraw for non-code Agent outputs? | **OPEN / W38 PRIORITY** | Documents, messages, tickets, CRM, datasets and infrastructure examples |
| G-W67 | Can generic A2A `referenceTaskIds` become typed recovery lineage (`predecessor` / `supersedes` / `repairs` / `compensates`) across systems? | **OPEN / W38 PRIORITY** | Typed relation/extension semantics, TCK and interoperable implementations |
| G-W68 | Can a new recovery task carry fresh user delegation, workload identity and policy evidence rather than inheriting authority from shared context/reference? | **OPEN / W38 PRIORITY** | Authorization profiles, referenced-task access rules and recovery workflows |
| G-W69 | Can one incident ID span vendor session IDs, MCP task IDs, A2A task IDs and durable-effect remediation records? | **NEW / W35 PRIORITY** | Trace-context mappings and cross-protocol implementations |
| G-W70 | Can task-state evidence distinguish cancellation intent, observed terminal state and the exact external effects that committed during the race window? | **NEW / W35 PRIORITY** | Task/event logs, idempotency and effect-ledger implementations |
| G-W71 | Does F.748.93 approval/publication produce inspectable implementation, conformance and cross-vendor interoperability evidence? | **OPEN / W38 MONITOR** | Conformance methods, implementations and interoperability results |
| G-W72 | Can recovery/remediation completion be expressed as portable machine-readable proof accepted by the required authority? | **NEW / W38 PRIORITY** | Normative completion evidence, acceptance semantics and interoperable implementations |
| G-W73 | Can Poppy publisher version releases lead to independently tested cross-company identity, authorization, revocation and durable effect/recovery contracts? | **OPEN / 1.0 PUBLISHED / CROSS_PROVIDER_CONFORMANCE_OPEN** | Independent 1.0 frozen-version TCK, multi-company identity/authorization, approval replay/revocation, durable-effect ledger and recovery proof |
| G-W74 | Can NIST agent identity tenets be implemented as testable audit and approval contracts for independent Build 3 demonstrations? | **NEW / W45 OPEN** | Published testable artifacts and verified agent authority/action traces |
| G-W75 | Does Tencent Hy4 release its exact full-version weights, system card, license and matched independent agentic evaluation beyond Hy4-preview? | **NEW / W45 OPEN** | Revision-bound model artifacts and independent evaluations |
| G-W76 | Will the 2026-11-07 media AI standard co-build generate formal multi-party verified standards and deployable governance evidence? | **NEW / W45 OPEN** | Signed governance/standard deliverables and independent implementation traces |

## W38 Active Shortlist / W38 当前优先清单

1. **G-W67** — typed recovery lineage beyond generic contextual task references
2. **G-W68** — successor authority / explicit re-authorization for follow-up recovery work
3. **G-W60 / G-W63 / G-W66** — committed effects, rollback/compensation and remediation completion evidence
4. **G-W45 / G-W49 / G-W53** — continuous authorization plus scoped exception / break-glass lifecycle
5. **G-W72** — portable proof that recovery/remediation obligations were completed and accepted
6. **G-W71** — F.748.93 implementation / conformance / operational interoperability evidence remains an open maturity gap

## Durable correction / 耐久纠偏

```text
Consent ≠ Approval ≠ Publication ≠ Implementation ≠ Conformance
Protocol publication ≠ operational maturity
referenceTaskIds exists ≠ typed recovery relation exists
Task reference ≠ Task read/write authority
Context continuity ≠ authority continuity
Runtime stop ≠ rollback ≠ remediation completion
```


## 2026-09-30 W40 identity/governance calibration

NIST NCCoE now displays `Soliciting Comments` and exposes a newly observed comments-summary resource. This is a durable project/governance state update, so G-W03's next-evidence target advances to the promised draft project description and any inspectable implementation/crosswalk artifacts. The watch question remains open: feedback synthesis and project status do not establish reusable cross-ecosystem authority semantics or conformance.


## 2026-10-04 W40 post-hoc special calibration
The post-hoc reconciliation adds two material product/model clusters that were not represented in the settled W40 evidence chain:

- Anthropic Sonnet 5.5, event date 2026-09-28;
- OpenAI dots plus 2026-09-29 Agents API/model implementation changes.

Current watch effects:
- **G-W08 strengthened:** dots is direct first-party evidence that a long-running agent surface is being integrated into a core AI product.
- **G-W22 strengthened:** execution-channel expansion raises the burden of proving one authority envelope across app connections, cloud-computer actions and other triggers.
- **G-W23 strengthened:** always-on execution makes owner/sponsor continuity and autonomous-task accountability more operationally important.
- **G-W25 strengthened:** ongoing agents increase the importance of reconstructing the exact agent definition, policy and connected-app state that executed.
- **G-W30 remains open:** vendor product telemetry does not establish a portable agent-session evidence schema.

No watch item is closed by these vendor releases.

```text
PRODUCT_MATURITY != CROSS_VENDOR_STANDARDIZATION
ALWAYS_ON_EXECUTION != PORTABLE_ACCOUNTABILITY
VENDOR_TELEMETRY != UNIVERSAL_EVIDENCE_SCHEMA
```

## 2026-10-07 W41 NIST/A2A calibration
- **G-W03 strengthened in project specificity:** NIST's 2026-09-24 DevSecOps update names Build 3 as an agentic-SI demonstration scope and the DevSecOps environment as the first implementation use case for the SI Agent Identity and Authorization project.
- G-W03 remains OPEN: planned single implementation != completed demonstration != reusable cross-ecosystem authority semantics != conformance.
- A2A Java `v1.4.0.Final` and Python `v1.2.2` increase inspectable SDK implementation breadth inside the A2A Project lineage.
- G-W02 remains OPEN: SDK ACTS/SUT behavior and multiple SDK releases do not by themselves prove cross-vendor conformance or interoperability results.

```text
IMPLEMENTATION_USE_CASE_PLANNED != IMPLEMENTATION_COMPLETED
SDK_TEST_HARNESS_BEHAVIOR != CONFORMANCE_RESULT
SAME_PROJECT_LINEAGE != INDEPENDENT_SUPPORT
```

## 2026-10-11 Poppy draft calibration
G-W73 OPEN after first-party Poppy Draft 0.1 observed 2026-10-11. Sierra announcement 2026-10-06, site update label 2026-10-09, draft first-publication date UNVERIFIED. Draft at-most-once and scoped authorization are not operational conformance. No prior recovery watch closed. W41 FINAL; October Monthly OPEN.


## 2026-11-02 September–October Special — source-specific follow-up (no new canonical ID assigned)
- **Model economics:** obtain matched full-run token/cache/tool/retry accounting for Opus 5.5 and Haiku 5.5, not just publisher price comparisons; no independent benchmark was run by the Special.
- **AI-assisted scientific discovery:** trace the Anthropic ART enzyme report to disclosed experimental protocols and independent biochemical replication; biological mechanism and generalization remain OPEN.
- **Enterprise Agent control:** obtain exact Google Gemini agent resource scopes, human approvals, revocation/stop/rollback and durable effect trace for a comparable multi-app run; product documentation is not a tested trust contract.
- **OSS Scanner:** request a public, revision-bound finding→triage→patch→regression→accepted-deployment path and rejected false positives; a provider program launch is not measured vulnerability reduction.
- September [Special](../reports/weekly/2026/2026-09-special-event-reconciliation-2026-11-02.md); October [Special](../reports/weekly/2026/2026-10-special-event-reconciliation-2026-11-02.md). No original hypothesis `CLOSED`, `STRENGTHENED` or independent conformance state is retroactively changed.

## 2026-11-27 Special research follow-up / no new canonical watch IDs

- [Poppy 1.0](../reports/weekly/2026/2026-11-14-special-poppy-v1-contract-stabilization.md): independent endpoint, authority and revocation evidence.
- [Agents SDK alpha.2](../reports/weekly/2026/2026-11-23-special-agents-sdk-alpha2-checkpoint-approval.md) and [AgentCore V2](../reports/weekly/2026/2026-11-12-special-agentcore-v2-default-runtime.md): version migration, approval identity, external effect ledger and restart replay remain OPEN.
- [Muse Ember](../reports/weekly/2026/2026-11-09-special-muse-ember-task-economics.md): matched task outcome and full-run costs, not token price alone.
- [AlphaProof Code](../reports/weekly/2026/2026-11-10-special-alphaproof-code-verified-software.md): revision-bound proof and specification acceptance.

All 23 added Specials are linked through the [2026 Special index](../reports/weekly/2026/README.md). This is evidence/verification planning, not retroactive hypothesis strengthening or closure.

## 2026-12-10 scoped evidence follow-up

Within the existing recovery/implementation questions, obtain current owner scope and an authoritative receiver outcome alongside pending/held markers. Require original standard/model/clinical objects for directory leads; consultation receipt does not settle final normative status. No new canonical H number is assigned by this handoff.
