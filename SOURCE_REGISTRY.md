> [!NOTE]

## 2026-12-27｜Registry identity reconciliation / 来源身份对账

Updated through: **2026-12-27** (scoped registry reconciliation on Asia/Shanghai date; not a full registry census, external-world cutoff, or state-transition timestamp)

- Reread the first-party [individual-draft history](https://datatracker.ietf.org/doc/draft-agentic-ai-usecases-requirements/history/) and [WG history](https://datatracker.ietf.org/doc/draft-ietf-agentproto-usecases-requirements/history/) on December 27: individual `draft-agentic-ai-usecases-requirements-07` was posted November 2 and its November 7 WG state was Candidate for WG Adoption, not yet the separately named WG document. The WG family `draft-ietf-agentproto-usecases-requirements-00` was posted November 20; the November 29 history entry registers the replacement relation and Intended Informational status. WG `-01` was posted December 8, with December 9 text date, and remains the visible Active WG Internet-Draft on this retrieval; no new revision or RFC established
- The November 25 row's working-group wording for individual `-07` is an imprecise historical identity label, not proof of WG adoption. Do not merge the two naming families or infer an exact status-transition timestamp beyond the dated publisher entries. The December 21 anchor below remains valid; the existing [entity card](entities/README.md) and [relation map](maps/README.md) retain the earlier bounded observation. One publisher lineage, no independent protocol conformance or runtime validation
- 中文：12 月 27 日只复核上述个体草案与工作组草案的官方登记，11 月 7 日为候选采纳状态，不能把旧编号直接当作工作组正式文稿编号；11 月 20 日工作组 `-00` 发布、11 月 29 日正式登记替代关系，现行 `-01` 未变化；保留原历史读数与已收录的12月后继条目，不改写当时的观察

## 2026-12-21｜Current AgentProto draft anchor / 当前工作组文稿

- G-IETF-AGENTPROTO-UCREQ-01｜G1 WG metadata｜[version history](https://datatracker.ietf.org/doc/draft-ietf-agentproto-usecases-requirements/history/) records -01 available 2026-12-08; [versioned text](https://datatracker.ietf.org/doc/html/draft-ietf-agentproto-usecases-requirements-01) dated 2026-12-09; observed 2026-12-21 as Active Internet-Draft / WG Document / Intended Informational, not an RFC
- -00 below is the retained dated observation, not the current revision. CMN-10 describes revocation notification along the delegation chain; the text is not an implementation or a conformance receipt

## 2026-12-01｜Current version/status anchors
- G-OPENAI-AGENTS-PYTHON-V0261｜G2｜published 2026-11-30T18:53:08Z｜https://github.com/openai/openai-agents-python/releases/tag/v0.26.1 ｜first-party release, not independent SDK execution or adoption
- G-IETF-AGENTPROTO-UCREQ-00｜G1 WG metadata｜document 2026-11-20, page updated 11-29, observed 12-01｜https://datatracker.ietf.org/doc/draft-ietf-agentproto-usecases-requirements/ ｜Active Internet-Draft / WG Document / Intended Informational；replaces individual draft-07, not RFC
- Current route correction: older active draft-07 references below are historical observations, not the current canonical route；precise replacement transition time UNKNOWN

> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `SOURCE REGISTRY`
> - **Role:** Current admitted source-identity registry and bounded current-state notes for recurring observatory evidence surfaces
> - **Authority:** Current registry authority for the source identities actually listed here
> - **Current meaning:** `Updated through` is a registry-cutoff statement, not a claim that the entire observatory or external world was last observed on that date. Newer periodic sources may exist before formal registry admission
> - **Evidence boundary:** Registry presence does not equal independent corroboration, truth, current deployment or universal authority. Each source remains proposition-, version-, date- and scope-bounded
> - **Cross-document relation:** Methodology defines source levels and independence; reports may cite newer time-scoped sources; durable admission here should occur only when identity/ownership/relevance are clear
> - **Update trigger:** Update when a source becomes a recurring durable evidence surface, when identity/status notes need correction, or when a listed current-state note is materially stale
> - **Preservation rule:** The existing subject remains the owning repository document. Dated origin/status statements keep their original time boundary; later evidence changes current interpretation through explicit edits rather than silent historical rewrite

# Source Registry / 权威信源注册表

## 2026-11-25 bounded G2/G0 successors — ADK 2.15.1, Agents SDK 0.26.0 / 1.0.0-alpha.2, IETF draft-07
- G-ADK-PY-V2-15-1 | G2 | google/adk-python | release-note version date 2026-11-24; GitHub published_at 2026-11-25T01:01:43Z / 2026-11-25 09:01:43 Asia/Shanghai | first_observed_at 2026-11-25 10:20:00 Asia/Shanghai | stable issuer release fixes RemoteA2aAgent streamed-output persistence when last_chunk is absent and includes compatibility/routing fixes; not independent Runtime or recovery validation | https://github.com/google/adk-python/releases/tag/v2.15.1
- G-OPENAI-AGENTS-SDK-V0-26-0 | G2 | openai/openai-agents-python | published_at 2026-11-24T03:15:47Z / 2026-11-24 11:15:47 Asia/Shanghai | first_observed_at 2026-11-25 10:20:00 Asia/Shanghai | stable issuer release includes guardrail queue-stop, local-image approval, MCP metadata precedence, Docker mount, Realtime guardrail and redaction changes; late-observed prior-day release, no independent security regression | https://github.com/openai/openai-agents-python/releases/tag/v0.26.0
- G-OPENAI-AGENTS-SDK-V1-0-0-ALPHA-2 | G2 | openai/openai-agents-python | published_at 2026-11-23T20:11:07Z / 2026-11-24 04:11:07 Asia/Shanghai | first_observed_at 2026-11-25 10:20:00 Asia/Shanghai | prerelease GitHub preview documents resumable sessions and pending-approval restore across workers, atomic conditional writes and one writer/session; partial external effects require reconciliation, terminated commands are not restarted and 250ms cancellation cleanup does not guarantee tool termination | https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.2
- G-IETF-AGENTIC-AI-USECASES-REQ-07 | G0 | IETF AgentProto working-group Internet-Draft | publication_date 2026-11-02 | first_observed_at 2026-11-25 10:20:00 Asia/Shanghai | Active Internet-Draft / Intended Status Informational; explicit credential validation, revocation propagation, dialog resume and authorization-check requirements; not IETF-endorsed, no formal standing, not an RFC or conformance result | https://datatracker.ietf.org/doc/html/draft-agentic-ai-usecases-requirements-07
- Same-repository OpenAI stable/alpha releases are distinct version objects but one issuer lineage; do not count as independent corroboration; deployment and external-effect transition dates remain UNVERIFIED


## 2026-11-22 Registry v1.8.11 newly observed issuer release
- G-MCP-REGISTRY-V1-8-11 | G2 | modelcontextprotocol/registry | published_at 2026-11-21T14:21:29Z / 2026-11-21 22:21:29 Asia/Shanghai | first_observed_at 2026-11-22 15:07:21 Asia/Shanghai / 2026-11-22T07:07:21.521Z | release describes 8-vCPU production database, promoted v1.8.10, Grafana dashboards/alerts and hosted registry usage collector, issuer evidence only, NOT independent production rollout or portable authority/recovery | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.11
- Same-issuer [PR #1874](https://github.com/modelcontextprotocol/registry/pull/1874) is source provenance, not independent validation of deployment, data quality or conformance


## 2026-11-21 bounded G2 successors — ADK Python v2.15.0 and MCP Registry v1.8.10
- G-ADK-PY-V2-15-0 | G2 | google/adk-python | published_at 2026-11-19T22:59:36Z / 2026-11-20 06:59:36 Asia/Shanghai | first_observed_at 2026-11-21 04:57:19 Asia/Shanghai | issuer release adds experimental session buffering, scoped environments, multi-run evaluation, artifact service and explicit MCP prompt arguments; source/release claims, not independent runtime, conformance, recovery or security validation | https://github.com/google/adk-python/releases/tag/v2.15.0
- G-MCP-REGISTRY-V1-8-10 | G2 | modelcontextprotocol/registry | published_at 2026-11-20T09:31:49Z / 2026-11-20 17:31:49 Asia/Shanghai | first_observed_at 2026-11-21 04:57:19 Asia/Shanghai | issuer release improves incremental listing query planning, authentication retry and multi-proof verification, preserves API ordering/filtering; discovery server release not portable delegated authority, SDK conformance or durable-effect recovery | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.10
- Two distinct repositories and issuers but not independent corroboration of each other's operational claims，do not backdate 11-21 observation to release dates，production rollout transition UNKNOWN


## 2026-11-19 bounded G2 source successors — MCP v2.5.0 / Poppy 1.1 revisions
- G-MCP-SERVERS-V2-5-0 | G2 | modelcontextprotocol/servers | published_at 2026-11-18T09:13:14Z | observed_at 2026-11-19T00:31:26.697Z | issuer reports eight vulnerabilities fixed across git 2026.11.18 / filesystem 2.4.0 / everything 2.3.1, retains Windows and Git confinement limitations | https://github.com/modelcontextprotocol/servers/releases/tag/v2.5.0
- G-POPPY-1-1-20261118-REV | G2 | personal-agent-protocol same-issuer Draft commits | latest inspected 589743afa56ee02bea71d1509c29b0b4ca5b3e50 committed 2026-11-18T14:30:27Z | observed_at 2026-11-19T00:31:26.697Z | operator signatures, User ID replacement, draft implementation warning and feedback.tasks | https://github.com/personal-agent-protocol/personal-agent-protocol/commit/589743afa56ee02bea71d1509c29b0b4ca5b3e50
- Poppy 1.0 LATEST_PUBLISHED / 1.1 NEWEST_DRAFT, not independent conformance or published 1.1；MCP package fixes are publisher claims not independently executed tests
- [Original 2026-11-19 Native Daily](reports/daily/2026/11/2026-11-19.md)

## 2026-11-18 later-observed 2026-11-16 Poppy Demo revision
- **Git event time:** 2026-11-16T10:25:05Z (2026-11-16 18:25:05 Asia/Shanghai), pinned commit https://github.com/personal-agent-protocol/personal-agent-protocol/commit/656185321142da654fc255da5a9be6ef87c9de89
- **Observed here:** 2026-11-18T17:40:21+08:00; this observation is later than the event and cannot be attributed to the unidentified original Nov16 Native run
- **Exact file change:** content/shared/demos.mdx, 3 additions and 3 deletions; Cliffside Retail 0.4→1.0, Poppy Demo Agent 0.3→0.4, Print with Poppy 0.3→0.4
- **Evidentiary strength:** G2 issuer documentation of Demo protocol_version labels / issuer statement about live versions; not an independent endpoint test, SDK conformance, deployment timestamp, adoption denominator or runtime effect trace
- **Status:** one publisher lineage, G-W73 and W47-1..4 OPEN; original Nov16 task RUN_REPORTED / original Native Daily NOT_RETAINED
- **Recovery dossier:** [11-16 late source reconstruction](history/2026-11/2026-11-18-global-nov16-research-reconstruction/INTEGRATED.md)


## 2026-11-18 Poppy 1.1 Draft current-source successor
- 1.1 was added as an unpublished Draft in first-party pinned commit a1deeab03c519b0597df4e060fe20bc16d41c31e with Git committer time 2026-11-17T14:27:23Z, first observed by this observatory on 2026-11-18 05:02:42 Asia/Shanghai
- 1.0 remains the latest publisher-declared published version, with manifest publication label 2026-11-14; NEWEST_DRAFT is not LATEST_PUBLISHED
- Git commit time is not a proven website deployment timestamp and publisher spec source is not independent cross-provider acceptance
- G-W73 / W47-1..4 stay OPEN for authorization, revocation, external effects and recovery verification
- https://github.com/personal-agent-protocol/personal-agent-protocol/commit/a1deeab03c519b0597df4e060fe20bc16d41c31e


## 2026-11-15 Poppy 1.0 version-status forward successor
- observed at 2026-11-15 14:38:36 Asia/Shanghai from pinned first-party `85b41ff27e8f6a098d06b71f14d83b1513c728a5`, `1.0 published=2026-11-14`, spec describes version 1.0 rather than Draft
- release commit `8c02b4282eda53468a7c09412558bc8b060d95f6` committer date `2026-11-14T15:12:25Z` is Git evidence, not proof of exact public website transition
- earlier 2026-11-14 08:28 Draft entry remains historically true for its pinned older revision; new 1.0 publication is one publisher lineage not independent conformance
- H46-1 and G-W73 remain OPEN for authorization, revocation, multi-provider test and durable effects recovery
- https://github.com/personal-agent-protocol/personal-agent-protocol/blob/85b41ff27e8f6a098d06b71f14d83b1513c728a5/content/versions/versions.json | https://github.com/personal-agent-protocol/personal-agent-protocol/commit/8c02b4282eda53468a7c09412558bc8b060d95f6


## 2026-11-11 current Poppy version successor
- Publisher version manifest at `ed474089d0fdeafae9584a95cfcc485209d8b124` records `0.4 published=2026-11-10`，Changelog describes 1.0 Release Candidate，observed 2026-11-11 16:37:06 Asia/Shanghai
- Publishing Git commit `48039002795c9ebb390f1966fb70f82e4790efb6` has UTC commit time 2026-11-11 02:36:55，does not alone prove exact status_transition_date which remains UNVERIFIED
- Same issuer and same Poppy identity as earlier dated Draft rows，not a new independent source lineage or conformance result
- Manifest: https://github.com/personal-agent-protocol/personal-agent-protocol/blob/ed474089d0fdeafae9584a95cfcc485209d8b124/content/versions/versions.json
- Release commit: https://github.com/personal-agent-protocol/personal-agent-protocol/commit/48039002795c9ebb390f1966fb70f82e4790efb6


Historical checkpoint — Updated through: **2026-11-25** (latest admitted Registry release first observed 2026-11-22 15:07:21 Asia/Shanghai; Nov21 ADK and Registry v1.8.10 admissions, earlier Poppy Draft and Demo-label records retain their own dated provenance; this is not independent external runtime or recovery evidence)

| ID | Level | Source | Coverage | URL |
|---|---|---|---|---|
| G-PAP-DEMO-2026-11-16-LATE-OBS-20261118 | G2 | Poppy first-party GitHub #200 demo metadata | Git commit 2026-11-16T10:25:05Z changes three version labels in content/shared/demos.mdx: Cliffside Retail→1.0, Poppy Demo Agent→0.4, Print with Poppy→0.4; first observed in retrospective check 2026-11-18T17:40:21+08:00, live/interop/runtime independently unverified | https://github.com/personal-agent-protocol/personal-agent-protocol/commit/656185321142da654fc255da5a9be6ef87c9de89 |
| G-PAP-1-1-DRAFT-OBS-2026-11-18 | G2 | Poppy first-party version manifest at fixed Git revision | 1.1 NEWEST_DRAFT, no published field; 1.0 LATEST_PUBLISHED with publisher publication label 2026-11-14, Git #201 at 2026-11-17T14:27:23Z, first observed 2026-11-18 05:02:42 Asia/Shanghai, website transition UNVERIFIED, independent cross-provider conformance OPEN | https://github.com/personal-agent-protocol/personal-agent-protocol/blob/a1deeab03c519b0597df4e060fe20bc16d41c31e/content/versions/versions.json |
| G-PAP-1-0-PUBLISHED-OBS-2026-11-15 | G2 | Poppy first-party pinned manifest and specification | `published=2026-11-14` at `85b41ff27e8f6a098d06b71f14d83b1513c728a5`; Git commit `8c02b4282eda53468a7c09412558bc8b060d95f6` at `2026-11-14T15:12:25Z`, observed 2026-11-15 14:38:36 Asia/Shanghai，exact website transition UNVERIFIED, cross-provider conformance OPEN | https://github.com/personal-agent-protocol/personal-agent-protocol/blob/85b41ff27e8f6a098d06b71f14d83b1513c728a5/content/versions/versions.json |
| G-PAP-1-0-DRAFT-2026-11-14 | G2 | personal-agent-protocol/personal-agent-protocol first-party versioned specification | Pinned main `31c87cc353933907157b18f06bf31ac3f168f415` reads 1.0 Draft spec and 1.0 manifest entry without published date；observed 2026-11-14 08:28:00 Asia/Shanghai，first publication/transition date UNVERIFIED，not RELEASED_1_0 or conformance | https://github.com/personal-agent-protocol/personal-agent-protocol/blob/31c87cc353933907157b18f06bf31ac3f168f415/content/versions/1.0/spec.mdx |
| G-MCP-REGISTRY-V1-8-9-2026-11-10 | G2 | modelcontextprotocol/registry first-party release | v1.8.9 published 2026-11-10T11:08:07Z，observed 2026-11-14 08:28:00 Asia/Shanghai；publisher says incremental-sync pagination and staged autoscaling guards，no deployed availability, authority or execution certification | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.9 |
| G-MCP-SERVERS-V2-4-0-2026-11-11 | G2 | modelcontextprotocol/servers official GitHub release | v2.4.0 published 2026-11-11T07:07:16Z，observed 2026-11-12 18:53:37 Asia/Shanghai；filesystem 2.3.0 / git/fetch 2026.11.11 issuer security fix statements，not independent validation or protocol TCK | https://github.com/modelcontextprotocol/servers/releases/tag/v2.4.0 |
| G-PAP-0-4-DRAFT-REVISION-2026-11-08 | G2 | Poppy first-party GitHub | 0.4 DRAFT at a2ca25ab43eccc045bc7f2b86d3b579088da9af1 compared with 46beb2139417ad7b990dbf9b2dc84ddc3dd494d9 ahead 9 behind 0 changed_files 45 on 2026-11-08, no released 0.4 or independent conformance | https://github.com/personal-agent-protocol/personal-agent-protocol/blob/a2ca25ab43eccc045bc7f2b86d3b579088da9af1/content/versions/versions.json |
| G-PAP-0-4-DRAFT-REVISION-2026-11-09 | G2 | Poppy first-party GitHub | Current main b2569c552d100922e7d60829d33a0fc50d88e822 is 3 commits ahead and 0 behind prior observed a2ca25ab43eccc045bc7f2b86d3b579088da9af1, 46 changed files; Session-scoped tasks endpoint and website Operations approval endpoint added; 0.4 remains Draft, no independent conformance | https://github.com/personal-agent-protocol/personal-agent-protocol/compare/a2ca25ab43eccc045bc7f2b86d3b579088da9af1...b2569c552d100922e7d60829d33a0fc50d88e822 |
| G-AGENT-SUBSTRATE-1-0-2026-11-05 | G2 | Agent Substrate canonical GitHub release | v1.0.0 published 2026-11-05; actor snapshot, suspend/resume, SPIFFE identity and egress gateway are documented project features; release notes include node-loss snapshot restore work; independent runtime and cross-cloud conformance not executed | https://github.com/agent-substrate/substrate/releases/tag/v1.0.0 |
| G-CNCF-AGENT-SUBSTRATE-SANDBOX | G1 | CNCF project registry | Current CNCF project page lists Agent Substrate at Sandbox maturity; exact admission transition date not established here; Sandbox is not Incubating or Graduated | https://www.cncf.io/projects/agent-substrate/ |
| G-GOOGLE-AGENT-SUBSTRATE-2026-11-05 | G4 | Google Cloud first-party engineering announcement | 2026-11-05 announcement describes CNCF donation and GKE managed service GA; GKE product availability and cross-cloud conformance remain distinct | https://cloud.google.com/blog/products/containers-kubernetes/open-infrastructure-for-autonomous-agents-comes-to-cncf |
| G-OPENAI-BIOBASICSBENCH-2026-11-06 | G4 | OpenAI first-party research announcement | BioBasicsBench announced 2026-11-06 with 100 tasks, five task areas, 37 model/effort settings and 18,500 results; public task pack and independent reproduction not verified | https://openai.com/index/measuring-how-ai-agents-handle-wet-lab-science |
| G-NOUS-ARETE-27B-2026-11-06 | G2 | Nous Research model card and release | Arete-27B weights, training data and evaluation pointers published 2026-11-06; SFT-only training and issuer-defined evaluation; metrics and value labels not independently reproduced | https://huggingface.co/NousResearch/Arete-27B |
| G-NIST-AGENT-IAM-TENETS-2026-10-27 | G1 | NIST official authors | 10 initial design tenets published 2026-10-27 and first observed here 2026-11-08; not final NIST SP standard or deployed NCCoE implementation | https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems |
| G-TENCENT-HY4-ANNOUNCEMENT-2026-11-04 | G2 | Tencent Hy | Hy4 issuer product/model publication 2026-11-04, weights/card future-facing, internal benchmark claims not independently rerun, preview is separate object | https://www.tencent.com/zh-cn/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ |
| G-XINHUA-MEDIA-AI-COBUILD-2026-11-07 | G1 | Xinhua | 22 organizations launch 2026-11-07, approximately two years intended to co-develop AI media application rules, initiative not final internationally normative standard | https://www.news.cn/tech/20261107/21e47a63f43740e5a4f91f2400435c32/c.html |
| G-DARTMOUTH-STORY | G1 | Dartmouth AI | 1956 field formation | https://ai.dartmouth.edu/our-story |
| G-STANFORD-INDEX-2026 | G1 | Stanford HAI | 2026 global AI index | https://hai.stanford.edu/ai-index/2026-ai-index-report |
| G-TRANSFORMER | G3 | Original paper | Transformer architecture | https://arxiv.org/abs/1706.03762 |
| G-OPENAI-RELEASE-NOTES | G2 | OpenAI | ChatGPT product chronology | https://help.openai.com/en/articles/6825453-chatgpt-release-notes |
| G-OPENAI-DOTS-2026-09-29 | G2 | OpenAI | Dots always-on ChatGPT agent surface; cloud computer + connected-app execution under product controls; product implementation != portable protocol/authority | https://help.openai.com/en/articles/6825453-chatgpt-release-notes |
| G-OPENAI-API-CHANGELOG | G2 | OpenAI API | Dated API/model implementation chronology; 2026-09-29 includes Agents API computer use and GPT-6.1 Sol/multi-agent beta changes | https://developers.openai.com/api/docs/changelog |
| G-ANTHROPIC-SONNET-5-5 | G2 | Anthropic | Claude Sonnet 5.5 first-party release dated 2026-09-28; model/provider evidence, not protocol or independent reproduction | https://www.anthropic.com/claude-sonnet-5-5 |
| G-PAP-ANNOUNCEMENT-2026-10-06 | G2 | Sierra | Poppy initiative announcement published 2026-10-06; proposed protocol != deployed system | https://sierra.ai/blog/introducing-personal-agent-protocol |
| G-PAP-0-1-DRAFT | G2 | Poppy first-party project | Published Draft 0.1, publisher-declared 2026-10-09, first observed 2026-10-11; now frozen versioned path, exact first-public-access timestamp UNVERIFIED; design != conformance | https://personalagentprotocol.org/docs/0.1/spec |
| G-PAP-0-2-WIP-2026-10-19 | G2 | Poppy first-party project | 2026-10-19 observed Draft 0.2 WIP; 2026-10-25 issuer website changelog claims Version 0.2 Published 2026-10-24 and frozen at versioned path, while inspected GitHub main 39b35bdf still says Draft 0.2 and manifest has no 0.2 published field; cross-surface CONFLICT at 2026-10-25/26 observation; as of 2026-10-27 observed GitHub main a95b757872533a6ef1e1a9bcf29802857d2e5ff4 manifest now records 0.2 published=2026-10-24, matching publisher site; exact website deployment chronology UNVERIFIED; versioned 0.2 spec header says Version 0.2 while Introduction calls it draft before stable 1.0, so published 0.x != STABLE_1_0 != conformance | https://personalagentprotocol.org/docs/0.2/spec |
| G-PAP-0-3-ISSUER-2026-10-25 | G2 | Poppy first-party website and GitHub | First observed 2026-10-25 as Draft 0.3 / In progress; 2026-10-27 GitHub main `a95b757872533a6ef1e1a9bcf29802857d2e5ff4` includes draft 0.3 entry; at 2026-10-30 cutoff GitHub main `3e9bada9ec8f66777b43e429d49574131dc2f67e` contains material Draft 0.3 source revision with committer timestamp 2026-10-29T14:36:58Z and changes to Session/OAuth, Poppy-Session JWT, Company-defined scopes and Operations v2; 2026-10-31 05:04:36 Asia/Shanghai recheck: public main `1de1990e4978b42179fe0e3e0ae554271808c308` is 6 commits ahead of `3e9bada9ec8f66777b43e429d49574131dc2f67e`, 0 behind; local 2026-10-31 00:00:54 source revisions add signed-out Company without OAuth, Web Bot Auth operator SHOULD, agent-only browser join and existing-login semantics, 04:43:43 mirror-public workflow source; 0.3 remains draft, website first availability/deployment chronology UNVERIFIED, validator/conformance NOT_EXECUTED, same issuer not independent corroboration | https://personalagentprotocol.org/docs/0.3/spec |
| G-PAP-0-3-PUBLISHED-2026-11-05 | G2 | Poppy first-party GitHub versions manifest and changelog | 2026-11-05 first observed 0.3 publisher-declared published=2026-11-04, with pinned version content; publication update commit 2289293d7af2e0df2a82bce89d60c1b40443750d has 2026-11-05T00:09:43Z committer timestamp; 0.4 currently Draft with no published field; exact web deployment time UNVERIFIED; no independent interoperability, TCK, production effect or recovery validation | https://github.com/personal-agent-protocol/personal-agent-protocol/blob/2a7009c9aad24542076c08b6c2467f3566dd5eec/content/versions/versions.json |
| G-PAP-DRAFT-PUBLISHER-2026-10-09 | G2 | Sierra | Dated 2026-10-09 first-party statement publishing Poppy draft; publisher claim, not independent availability timestamp or conformance | https://sierra.ai/blog/poppy |
| G-OPENAI-PRESENCE | G2 | OpenAI | Production-agent policy and escalation | https://openai.com/index/introducing-openai-presence/ |
| G-OPENAI-AGENT-SIGNED-REQUESTS | G2 | OpenAI | ChatGPT agent signed outbound HTTP requests and allowlisting | https://help.openai.com/en/articles/11845367 |
| G-OPENAI-WORKSPACE-AGENTS | G2 | OpenAI | Workspace Agent publishing, RBAC, connections, schedules, API triggers, approvals and constraints | https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business |
| G-OPENAI-CODEX-REVIEW | G2 | OpenAI | Codex PR review, intent-vs-diff reasoning and test execution | https://openai.com/index/introducing-upgrades-to-codex/ |
| G-OPENAI-REALTIME-CANCEL | G0 | OpenAI API | In-progress response cancellation; cancelled response state while Realtime session remains | https://platform.openai.com/docs/api-reference/realtime-client-events |
| G-GITHUB-AGENT-CONTROL-PLANE | G2 | GitHub | Enterprise Agent sessions, audit, policies and MCP governance | https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available/ |
| G-GITHUB-SESSION-STREAMING | G2 | GitHub | Agent session prompts, responses, tool calls, streaming and REST usage records | https://github.blog/changelog/2026-07-02-copilot-agent-session-streaming-is-now-in-public-preview/ |
| G-GITHUB-AGENT-COMMIT-PROVENANCE | G2 | GitHub | Agent-authored commits and back-link to session logs | https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs/ |
| G-GITHUB-COPILOT-APP-POLICY | G2 | GitHub | Isolated Agent workspaces landing changes through PR reviews, checks and audit history | https://github.blog/changelog/2026-07-27-manage-github-copilot-app-access-with-a-dedicated-policy/ |
| G-GITHUB-CHAT-SESSION-LOGS | G2 | GitHub | Session search and session-log retrieval from PR-associated Agent work | https://github.blog/changelog/2026-06-10-copilot-chat-now-sees-your-agent-sessions/ |
| G-GITHUB-AGENT-SESSION-MANAGEMENT | G0 | GitHub Docs | Monitor, steer and stop Agent sessions; Stop session ends Actions run while preserving pushed commits | https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents |
| G-GITHUB-PR-REVERT | G0 | GitHub Docs | Reverting a merged pull request creates a new PR that reverts the original merge commit | https://docs.github.com/en/enterprise-cloud@latest/pull-requests/how-tos/merge-and-close-pull-requests/reverting-a-pull-request |
| G-GITHUB-ARTIFACT-ATTESTATIONS | G0 | GitHub Docs | Signed build provenance, artifact digest, source SHA, workflow, environment and triggering event | https://docs.github.com/en/actions/concepts/security/artifact-attestations |
| G-GITHUB-ATTESTATION-USAGE | G0 | GitHub Docs | Generating and verifying artifact attestations | https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations |
| G-GITHUB-SLSA-L3 | G0 | GitHub Docs | Reusable workflows + artifact attestations for SLSA v1 Build Level 3 | https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/increase-security-rating |
| G-GITHUB-ATTESTATION-ADMISSION | G0 | GitHub Docs | Kubernetes admission enforcement for artifact attestations with Sigstore Policy Controller | https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/enforce-artifact-attestations |
| G-GITHUB-K8S-ADMISSION | G0 | GitHub Docs | TrustRoot, ClusterImagePolicy and image-admission verification model | https://docs.github.com/en/actions/concepts/security/kubernetes-admissions-controller |
| G-GITHUB-ATTESTATION-LIFECYCLE | G0 | GitHub Docs | Finding, deleting and lifecycle-managing attestations | https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/manage-attestations |
| G-GITHUB-OPA-ATTESTATION | G2 | GitHub Changelog | OPA Gatekeeper support for attestation-based Kubernetes admission policy | https://github.blog/changelog/2025-06-24-enforce-admission-policies-with-artifact-attestations-in-kubernetes-using-opa-gatekeeper/ |
| G-MS-FOUNDRY-HOSTED-SESSION-MANAGEMENT | G0 | Microsoft Learn | Hosted Agent session stop; terminate running compute while preserving persistent filesystem state for resume | https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/manage-hosted-sessions |
| G-GOOGLE-COMPUTER-USE | G2 | Google | Built-in computer use | https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/ |
| G-ANTHROPIC-MCP | G2 | Anthropic | MCP launch | https://www.anthropic.com/news/model-context-protocol |
| G-MCP-2026-07-28 | G0 | Model Context Protocol | 2026-07-28 specification; stateless core and formal extension framework including Tasks | https://blog.modelcontextprotocol.io/posts/2026-07-28/ |
| G-MCP-TASKS-EXTENSION | G0 | Model Context Protocol Tasks Extension | `SEP-2663` is Final on the Extensions Track; official `ext-tasks` publishes an immutable Stable `2026-07-28` schema while `draft` remains the Development track; extension/schema status != core-protocol maturity | https://tasks.extensions.modelcontextprotocol.io/seps/2663-tasks-extension |
| G-MCP-TASKS-EXT-TASKS | G0 | Model Context Protocol `ext-tasks` | Official Tasks extension schema/TypeScript SDK repository; Stable `2026-07-28` schema locked 2026-08-24; TypeScript extension SDK introduced 2026-09-23; GitHub `v0.2.2` published 2026-09-30T22:23:51Z and marked prerelease while npm exposes public package `0.2.2`; release label, package availability, extension status, cross-SDK implementation and operational conformance remain separate | https://github.com/modelcontextprotocol/ext-tasks |
| G-MCP-EMA | G0 | Model Context Protocol | Enterprise-Managed Authorization | https://blog.modelcontextprotocol.io/posts/enterprise-managed-auth/ |
| G-A2A | G0 | A2A Project | Agent interoperability specification | https://a2a-protocol.org/latest/ |
| G-A2A-DEFINITIONS | G0 | A2A Project | Normative protocol definitions; Message `referenceTaskIds` / `reference_task_ids` references Task IDs for additional context | https://a2a-protocol.org/latest/definitions/ |
| G-A2A-TASK-LIFECYCLE | G0 | A2A Project | Stateful task IDs, terminal task states, artifacts/history and context continuity across related tasks | https://a2aproject.github.io/A2A/latest/topics/life-of-a-task/ |
| G-A2A-CLI | G2 | A2A Project | Official A2A command-line client; v0.3.0 released 2026-09-24; official A2A main docs/home integration observed 2026-10-03 Asia/Shanghai; tooling implementation != protocol transition/conformance | https://github.com/a2aproject/a2a-cli |
| G-A2A-PYTHON-1-2-2 | G2 | A2A Project Python SDK | `v1.2.2`; release-note version date 2026-10-03; GitHub published 2026-10-05T09:50:04Z; SSE shutdown grace-period configuration plus REST/compatibility/terminal-state/push-config fixes; SDK/runtime implementation != protocol release != cross-SDK conformance | https://github.com/a2aproject/a2a-python/releases/tag/v1.2.2 |
| G-A2A-PYTHON-1-2-3 | G2 | A2A Project Python SDK | `v1.2.3`; release-note version date 2026-10-17; GitHub published 2026-10-19T10:10:57Z; observed 2026-10-22; issuer release notes list client v1.0 preference and v0.3 compatibility fixes, push-failure isolation, stream/ActiveTask lifecycle cleanup, contextvars and URL filtering; SDK fix claims != independent execution != protocol release != portable authority or durable-effect recovery | https://github.com/a2aproject/a2a-python/releases/tag/v1.2.3 |
| G-A2A-JS-1-3-0 | G2 | A2A Project JavaScript SDK | `v1.3.0` published 2026-09-29T10:40:16Z; database-backed Task and push-notification config stores; current 2026-10-09 docs describe task-state persistence, operator migrations, ownerResolver scoping, plaintext webhook credentials and config retention; SDK storage != worker resumption != external-effect recovery/conformance | https://github.com/a2aproject/a2a-js/releases/tag/v1.3.0 |
| G-A2A-JAVA-1-4-0 | G2 | A2A Project Java SDK | `v1.4.0.Final`; GitHub published 2026-09-28T17:07:49Z; includes ACTS SUT behavior for ITK, SSE parser/runtime changes, TaskAuthorizationProvider documentation and terminal-enqueue recovery fixes; SDK/test implementation != protocol release != passed conformance | https://github.com/a2aproject/a2a-java/releases/tag/v1.4.0.Final |
| G-A2A-JAVA-1.2-AUTH | G2 | A2A Project Java SDK | 1.2.0.Final released 2026-08-07; read-authorization hardening for referenced-task lookups; first observed by this repository 2026-08-31 | https://a2aproject.github.io/a2a-java/posts/a2a-java-sdk-1-2-0-final-released/ |
| G-A2A-JAVA-TASK-AUTH | G2 | A2A Project Java SDK | Per-user Task read/write/create authorization model across Task operations | https://a2aproject.github.io/a2a-java/1_2_0_Final/authorization/ |
| G-ITU-F74893 | G0 | ITU-T SG21 | F.748.93 Framework and Requirements for AI Agent Interoperability; Approved 2026-08-29; current status `In force (prepublished)`; English files available 2026-09-09; implementation/conformance unverified | https://www.itu.int/rec/T-REC-F.748.93-202608-P/en |
| G-ARD-SPEC | G0 | ARD Project | Federated discovery draft | https://github.com/ards-project/ard-spec |
| G-GITHUB-AGENT-FINDER | G2 | GitHub | Governed resource discovery | https://github.blog/changelog/2026-06-17-agent-finder-for-github-copilot-now-available/ |
| G-MS-ENTRA-AGENT-ID | G2 | Microsoft | First-class agent identity and governance | https://learn.microsoft.com/en-us/entra/agent-id/ |
| G-MS-ENTRA-AGENT-GOVERNANCE | G2 | Microsoft | Agent sponsors, access packages, expiry and Conditional Access | https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview |
| G-MS-ENTRA-AGENT-CA | G2 | Microsoft | Conditional Access subject/audience semantics for Agents and resource-scoped access | https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id |
| G-MS-ENTRA-WORKLOAD-CAE | G2 | Microsoft | Continuous Access Evaluation for workload identities; resource-side token rejection, revocation events and claims challenges | https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload |
| G-GCP-AGENT-IDENTITY | G2 | Google Cloud | Attested Agent Identity | https://docs.cloud.google.com/iam/docs/agent-identity-overview |
| G-AWS-AGENTCORE-IDENTITY | G2 | AWS | AgentCore Identity, credential and consent surfaces | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html |
| G-AWS-AGENTCORE-RUNTIME | G2 | AWS | AgentCore Runtime product architecture and 2026-09-18 Runtime V2 announcement | https://aws.amazon.com/blogs/machine-learning/the-new-agentcore-runtime-elastic-optimized-and-consistently-fast-starts/ |
| G-AWS-AGENT-REGISTRY | G2 | AWS | Agent Registry record lifecycle, approval and discoverability semantics | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-record-lifecycle.html |
| G-RFC-9421 | G0 | IETF / RFC Editor | HTTP Message Signatures | https://www.rfc-editor.org/rfc/rfc9421 |
| G-IETF-WEB-BOT-AUTH | G0 | IETF Internet-Draft | HTTP Message Signatures for automated traffic architecture | https://datatracker.ietf.org/doc/draft-meunier-web-bot-auth-architecture/ |
| G-CLOUDFLARE-WEB-BOT-AUTH | G2 | Cloudflare | Operational Web Bot Auth verification for bots and agents | https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/ |
| G-CLOUDFLARE-VERIFIED-AGENTS | G2 | Cloudflare | Verified bots and signed-agent handling | https://developers.cloudflare.com/bots/concepts/bot/verified-bots/ |
| G-NIST-IDENTITY | G1 | NIST NCCoE | Historical concept-paper identity remains Software and AI Agent Identity and Authorization; current NCCoE project surface observed 2026-10-03 displays Software and SI Agent Identity and Authorization with status `Soliciting Comments`; exact naming-display transition timestamp and project status-transition timestamp remain unverified | https://www.nccoe.nist.gov/projects/software-and-si-agent-identity-and-authorization |
| G-NIST-IDENTITY-COMMENTS-SUMMARY | G1 | NIST NCCoE | Summary of Comments on the Concept Paper; publication_date `2026-09-29` verified by NIST publication notice; first repository observation 2026-09-30; later correction 2026-10-02; feedback synthesis, not normative conformance | https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html |
| G-NIST-DEVSECOPS-BUILD3 | G1 | NIST NCCoE DevSecOps + SI Agent Identity and Authorization | 2026-09-24 announcement: Build 3 is being scoped for agentic SI; teams plan a single implementation and DevSecOps is named the first implementation use case for the SI Agent Identity and Authorization project; planning != deployed demonstration/conformance | https://www.nccoe.nist.gov/news-insights/new-nist-nccoe-resources-devsecops-and-october-28-webinar-agentic-si |
| G-NIST-ZTA-RUNTIME | G1 | NIST | Continuous access evaluation; continue, limit or revoke active sessions | https://pages.nist.gov/zero-trust-architecture/VolumeB/architecture.html |
| G-NIST-ZTA-207A | G1 | NIST | Identity-tier policy enforcement for cloud-native multi-cloud applications | https://csrc.nist.gov/pubs/sp/800/207/a/final |
| G-SPIFFE-CONCEPTS | G0 | SPIFFE | Short-lived workload identity, automatic credential rotation and trust bundles | https://spiffe.io/docs/latest/spiffe/concepts/ |

## Current-state notes / 当前状态注记

- F.748.93 was **Approved on 2026-08-29**; the Recommendation surface now reports **`In force (prepublished)`**, with English files available **2026-09-09**. Publication availability is standards-lifecycle evidence, not proof of implementation, conformance or deployed interoperability.
- A2A normative definitions include generic `referenceTaskIds` for additional context. This is not typed predecessor/supersedes/repairs/compensates recovery lineage.
- A2A Java SDK 1.2.0.Final hardened read authorization on referenced-task lookup. **Task reference ≠ Task authority.**
- The official A2A CLI is admitted as a G2 tooling source. Release `v0.3.0` remains dated 2026-09-24; A2A main integrated an official CLI docs/home entry in commit `27860f6444aea9b27961fdf51a00a567ea59068f`, observed 2026-10-03 Asia/Shanghai. **Official CLI implementation != new protocol release != independent interoperability/conformance evidence.**
- NIST NCCoE Software and AI Agent Identity and Authorization was retained historically as **Reviewing Comments** through the 2026-09-29 observation cut. On 2026-09-30 the authoritative project page displays **Soliciting Comments** and exposes a comments-summary resource hub. The exact state-transition timestamp remains unverified. The summary publication date is now verified as 2026-09-29 by a dated NIST publication notice; this date correction was observed on 2026-10-02 and does not rewrite the earlier point-in-time observation.
- A later 2026-10-03 authoritative recheck observes the current NCCoE project surface under **Software and SI Agent Identity and Authorization**, while the lifecycle display remains **Soliciting Comments**. NIST's CSRC concept-paper page separately states that, per the 2026-09-29 Executive Order on Inaugurating the Era of Super Intelligence, NIST is updating communications to use the term `super intelligence`. Preserve the historical AI-titled concept paper and earlier point-in-time observations; the exact project-page naming/display transition timestamp remains **UNVERIFIED**. These NIST surfaces share one institutional lineage and do not add independent-evidence credit.
- A later 2026-09-19 independent recheck recovered AWS first-party evidence absent from the initial Daily: a Runtime announcement dated 2026-09-18, an AWS-managed end-user Consent Portal, and Agent Registry approval/discovery lifecycle documentation. These are product-local AWS surfaces. Runtime performance/adoption statements remain provider claims unless independently reproduced; consent and registry approval do not establish portable successor authority, runtime authorization or recovery completion.
- MCP `SEP-2663` is **Final on the Extensions Track**. The official `ext-tasks` repository now distinguishes an immutable **Stable `2026-07-28` schema** from a separate **Development `draft`** track; repository chronology shows the stable snapshot was locked 2026-08-24 and the TypeScript extension SDK was introduced 2026-09-23. The Python SDK still lists Tasks as not yet implemented. `EXTENSION/SCHEMA STATUS != SDK IMPLEMENTATION != CORE-PROTOCOL MATURITY != OPERATIONAL CONFORMANCE`.

- A2A Python SDK `v1.2.2` is a durable G2 implementation/runtime source. Preserve its release-note version date (`2026-10-03`), GitHub publication timestamp (`2026-10-05T09:50:04Z`) and observatory observation (`2026-10-06`) separately. SSE shutdown grace-period configuration and compatibility/error-handling fixes are SDK evidence only; they do not establish a new A2A protocol release, cross-SDK conformance, portable authority, durable-effect rollback or recovery completion.

- A2A Java SDK `v1.4.0.Final` is a durable G2 SDK/runtime/test-harness source. Preserve `published_at=2026-09-28T17:07:49Z` and repository observation `2026-10-07` separately. ACTS SUT behavior in one SDK does not establish a passed cross-SDK/cross-vendor conformance result.
- NIST DevSecOps Build 3 planning is durable G1 project-direction evidence: the 2026-09-24 announcement names the DevSecOps environment as the first implementation use case for the SI Agent Identity and Authorization project. This is planning/scoping evidence, not proof that the demonstration is built, deployed, validated or that the identity project's lifecycle transition date is known.

## Maintenance rule / 维护规则

A source enters this registry only when its identity, ownership, and relevance are clear. Draft status and implementation status must remain explicit. Architecture convergence must not be mislabeled protocol convergence. Product-local workspace governance must not be mislabeled open cross-platform governance. Session telemetry must be distinguished from correctness and authorization proof. Product-specific commit/session linkage must not be mislabeled a universal Agent provenance standard. Artifact attestations establish build provenance and integrity evidence, not software safety, delegated-authority validity, or deployment authorization. Admission enforcement proves that configured policy can gate runtime entry; it does not prove ongoing runtime compliance. NIST Zero Trust runtime guidance is a general access-control architecture, not an Agent-specific revocation standard. SPIFFE workload identity must not be conflated with Agent delegation, build provenance or business authority. Microsoft Entra workload-identity CAE is strong implementation evidence for resource-side revocation enforcement in its documented scope; it must not be generalized to all resources, all identities, or universal Agent runtime termination. GitHub and Microsoft Foundry stop controls prove explicit runtime termination but not automatic policy-to-stop propagation. OpenAI Realtime cancellation is operation-level evidence, not Agent-session termination. GitHub revert semantics are code-change remediation evidence and must not be generalized into automatic rollback of arbitrary Agent side effects. A2A terminal-task semantics and MCP durable task identity strengthen recovery-state modeling, but neither proves a universal recovery protocol, automatic compensation, complete side-effect discovery, or inherited authority for a new recovery task. MCP Tasks extension detail must preserve the split state: `SEP-2663` Final on the Extensions Track, immutable Stable `2026-07-28` extension schema, separate Development `draft`, and SDK-specific implementation status; none of those facts alone establishes finalized core-protocol maturity or operational conformance. **Consent, approval, publication, implementation and conformance are separate protocol/standards states. Generic A2A Task references prove contextual linkage exists; they do not define typed recovery lineage, and referencing a Task does not authorize reading or controlling it.**

## 2026-09-30 NIST identity/governance current-state update

The newly observed NIST comments summary synthesizes stakeholder feedback around existing identity foundations, stable trust anchors with ephemeral/scoped credentials, task/context-aware authorization, delegation/accountability, signed intent and logically separate governance/control layers. It is admitted as a G1 project/governance source, not as a normative standard, cross-provider implementation, operational conformance result or recovery-completion proof.


## 2026-10-04 W40 post-hoc special-event admission
A post-settlement special reconciliation admitted three durable first-party source identities relevant to the W40 omission review: OpenAI dots, the dated OpenAI API changelog, and Anthropic Sonnet 5.5.

The events retain original external dates while repository observation/reconciliation remains 2026-10-04.

```text
EXTERNAL_EVENT_DATE != REPOSITORY_OBSERVATION_DATE
SOURCE_REGISTRY_ADMISSION != INDEPENDENT_CORROBORATION
PRODUCT_IMPLEMENTATION != PROTOCOL_CONFORMANCE
```

See `reports/weekly/2026/2026-W40-special-reconciliation-2026-10-04.md`.

## 2026-10-11 Poppy late reconciliation
The 2026-10-06 Sierra announcement and current Poppy Draft 0.1 site Updated 2026-10-09 are distinct chronological objects; initial draft publication UNVERIFIED, observed 2026-10-11. Draft discovery/session/authorization and optional operations are not implemented conformance or durable recovery. Both source entries share one initiative lineage, not two independent operational proof sources.


## 2026-10-12 Poppy publisher-date forward correction
Sierra's dated 2026-10-09 first-party post states it is publishing the Poppy draft that day. Record publisher_declared_draft_publication_date=2026-10-09, observed/reconciled 2026-10-12. The 2026-10-11 earlier initial-publication UNVERIFIED observation remains historically preserved; exact first public-access timestamp and prior availability remain UNVERIFIED. This is a date-precision correction, not a stable release, deployed conformance, once-only effect or recovery transition. Sierra and Poppy site share one initiative lineage, zero independent conformance corroboration. See history/2026-10/2026-10-12-poppy-draft-publication-date-reconciliation.md.


## 2026-11-02 post-hoc external Special source route — September/October 2026
The following first-party URLs were actually inspected on 2026-11-02 as dated source objects for two **non-canonical** post-hoc Specials. These are publisher/institutional sources, **not new independent scientific validations**. Existing source identifiers are not reassigned and no third-party corroboration is claimed.

| External dated object | Publisher identity and URL | Evidence class and boundary |
|---|---|---|
| 2026-09-22 Claude Opus 5.5 | Anthropic, https://www.anthropic.com/claude-opus-5-5 | Publisher model-release/economic claims; matched agent workload NOT_RERUN |
| 2026-09-23 ART enzyme research account | Anthropic, https://www.anthropic.com/research/claude-discovers-novel-enzyme-system | Publisher-reported laboratory discovery workflow; mechanism and independent lab replication OPEN |
| 2026-10-07 Claude Haiku 5.5 | Anthropic, https://www.anthropic.com/claude-haiku-5-5 | Vendor model/economic report; benchmark NOT_RERUN |
| 2026-10-08 Gemini agent | Google Cloud, https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/gemini-at-work/ | Product architecture and availability claim; multi-app action trace NOT_OBSERVED |
| 2026-10-08 Cyber Mission | Anthropic, https://www.anthropic.com/news/anthropic-cyber-mission | Program/OSS Scanner announcement; actual patch correctness NOT_VERIFIED |

Special records: [September](reports/weekly/2026/2026-09-special-event-reconciliation-2026-11-02.md) and [October](reports/weekly/2026/2026-10-special-event-reconciliation-2026-11-02.md). Original W39/W41 and all original Native Dailies remain unchanged. Multiple Anthropic pages share the same publisher family and cannot count as independent confirmations of each other's effects.

## 2026-11-27 September Special source admission

Actual recheck 2026-11-27; no issuer independence from a repost or version family, no original-day credit.

- [Muse Spark 1.3：跨 Harness 训练与长任务评价](reports/weekly/2026/2026-09-02-special-meta-muse-spark-harness-generalization.md) — Meta Research; https://research.meta.ai/blog/introducing-muse-spark-1-3; bounded publication/metadata evidence, limitations in Special.
- [NVIDIA PAIR：本地多设备推理路由与 Agent 执行隔离](reports/weekly/2026/2026-09-03-special-nvidia-pair-local-inference-routing.md) — NVIDIA; https://blogs.nvidia.com/blog/local-ai-ifa-next-gen-agents-nv-pair-rtx-spark/; bounded publication/metadata evidence, limitations in Special.
- [澳大利亚 DSX 产能计划：电力、设施与可调度 AI 算力](reports/weekly/2026/2026-09-09-special-nvidia-australia-capacity.md) — NVIDIA; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Expands-AI-Infrastructure-Capacity-in-Partnership-With-Australias-Data-Center-Ecosystem/default.aspx; bounded publication/metadata evidence, limitations in Special.
- [A2A JS 1.3.0：持久任务存储与恢复合同](reports/weekly/2026/2026-09-29-special-a2a-js-database-store-contract.md) — A2A Project; https://github.com/a2aproject/a2a-js/releases/tag/v1.3.0; bounded publication/metadata evidence, limitations in Special.

## 2026-11-27 October Special source admission

Actual later source reading; original access and issuer independence not inferred. Secondary-only scope and mutable source limits are recorded in the associated Special.

- [数学研究协作：可验证证明与研究贡献归属](reports/weekly/2026/2026-10-02-special-meta-mathematical-discovery.md) — Meta Research; https://research.meta.ai/blog/solving-open-research-problems-together.
- [Poppy 0.1：跨企业个人智能体授权合同](reports/weekly/2026/2026-10-09-special-poppy-draft-operation-contract.md) — Sierra；Poppy; https://sierra.ai/uk/blog/poppy ; https://personalagentprotocol.org/docs/0.1/spec.
- [Muse Wonder：长任务记忆与 Harness 评价](reports/weekly/2026/2026-10-12-special-muse-wonder-harness-evaluation.md) — Meta Research；Meta Developer; https://research.meta.ai/blog/muse-wonder ; https://dev.meta.ai/resources/blog/build-with-muse-wonder.
- [AgentCore Memory：记忆保留、计量与权限](reports/weekly/2026/2026-10-12-special-agentcore-memory-economics.md) — AWS; https://aws.amazon.com/about-aws/whats-new/2026/10/agentcore-memory-consumption-based-pricing/ ; https://aws.amazon.com/about-aws/whats-new/2026/10/agentcore-memory-long-term-memory-ttl/.
- [Agent 治理：从模型输出监管到行动责任](reports/weekly/2026/2026-10-12-special-governance-action-accountability.md) — Brookings; https://www.brookings.edu/articles/shaping-global-governance-of-ai-agents/.
- [Muse Spark Open：权重、硬件与开放许可边界](reports/weekly/2026/2026-10-15-special-muse-spark-open-hardware-contract.md) — Meta Research; https://research.meta.ai/blog/muse-spark-open.
- [A2A Python SDK 1.2.3：失败隔离与生命周期清理](reports/weekly/2026/2026-10-19-special-a2a-python-lifecycle-cleanup.md) — A2A Project; https://github.com/a2aproject/a2a-python/releases/tag/v1.2.3.
- [Genie 4：世界模拟与物理行动证据](reports/weekly/2026/2026-10-27-special-genie4-world-simulation.md) — Google DeepMind; https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/.
- [Oracle/NVIDIA：Vera Rubin 算力计划与可调度资源](reports/weekly/2026/2026-10-27-special-oracle-nvidia-vera-rubin-capacity.md) — NVIDIA；Oracle; https://nvidianews.nvidia.com/news/nvidia-and-oracle-expand-nvidia-vera-rubin-to-multi-gigawatt-scale-and-bring-nvidia-vera-cpu-to-oracle-cloud-infrastructure.

## 2026-11-27 November Special source admission

Actual later source reading; original access and issuer independence not inferred. Access failures, secondary source boundaries and mutable references are recorded in the associated Special.

- [Antigravity 化学信息学 Skills：领域工具与科学证据](reports/weekly/2026/2026-11-03-special-antigravity-cheminformatics-skills.md) — Google DeepMind; https://deepmind.google/blog/agentic-cheminformatics-with-google-antigravity/?hl=en.
- [Muse Ember：低成本模型与智能体任务经济学](reports/weekly/2026/2026-11-09-special-muse-ember-task-economics.md) — Meta Research; https://research.meta.ai/blog/muse-ember.
- [AlphaProof Code：机器检查证明与实现级安全](reports/weekly/2026/2026-11-10-special-alphaproof-code-verified-software.md) — Google DeepMind; https://deepmind.google/blog/introducing-alphaproof-code/.
- [Gemini 4 Carbon：模型卡与跨 Harness 评价合同](reports/weekly/2026/2026-11-10-special-gemini-carbon-evaluation-contract.md) — Google DeepMind; https://deepmind.google/models/model-cards/gemini-4-carbon/.
- [AgentCore V2：默认运行时迁移与会话恢复](reports/weekly/2026/2026-11-12-special-agentcore-v2-default-runtime.md) — AWS; https://aws.amazon.com/about-aws/whats-new/2026/11/new-agentcore-runtime-default/.
- [Poppy 1.0：草案到稳定合同的版本演进](reports/weekly/2026/2026-11-14-special-poppy-v1-contract-stabilization.md) — Sierra；Personal Agent Protocol; https://sierra.ai/blog/releasing-poppy ; https://personalagentprotocol.org/docs/changelog.
- [IETF Agentproto：对话管理、身份与通信需求](reports/weekly/2026/2026-11-20-special-ietf-agentproto-usecase-requirements.md) — IETF Datatracker; https://datatracker.ietf.org/doc/html/draft-ietf-agentproto-usecases-requirements-00.
- [OpenAI Agents SDK alpha.2：跨 Worker 审批与检查点迁移](reports/weekly/2026/2026-11-23-special-agents-sdk-alpha2-checkpoint-approval.md) — OpenAI; https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.2.
- [量子算法 Agent 团队：共享笔记与形式验证](reports/weekly/2026/2026-11-23-special-quantum-agent-teams-formal-verification.md) — Google DeepMind；Google Quantum AI; https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/?trk=public_post_comment-text.
- [Google ADK 2.15.1：工具校验、跨 Agent 流与发布证据](reports/weekly/2026/2026-11-25-special-google-adk-2151-release-boundaries.md) — Google ADK；PyPI; https://github.com/google/adk-python/releases/tag/v2.15.1 ; https://pypi.org/project/google-adk/2.15.1/.

## 2026-11-28｜MCP Registry and Servers issuer release successors

- G-MCP-REGISTRY-V1-8-17 | G2 | modelcontextprotocol/registry | published_at 2026-11-27T10:54:32Z / 2026-11-27 18:54:32+08:00 | first observed in this Native 2026-11-28T08:31:27+08:00 (cutoff-bound, exact request time unknown) | 发行方描述 staging/production usage jobs 工作负载身份迁移与共享凭证退役；包括远程 URL 校验修订，未独立确认生产执行或旧凭证失效 | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.17
- G-MCP-REGISTRY-V1-8-18 | G2 | modelcontextprotocol/registry | published_at 2026-11-27T16:20:22Z / 2026-11-28 00:20:22+08:00 | first observed in this Native 2026-11-28T08:31:27+08:00 (cutoff-bound, exact request time unknown) | 编辑时执行 publisher metadata 大小限制；发行方称前版进入生产，非本轮生产验证 | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.18
- G-MCP-REGISTRY-V1-8-19 | G2 | modelcontextprotocol/registry | published_at 2026-11-27T17:20:16Z / 2026-11-28 01:20:16+08:00 | first observed in this Native 2026-11-28T08:31:27+08:00 (cutoff-bound, exact request time unknown) | 发布和编辑的 distinct package ownership checks 资源边界；不能从检查存在推断所有权真实性 | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.19
- G-MCP-REGISTRY-V1-8-20 | G2 | modelcontextprotocol/registry | published_at 2026-11-27T20:16:57Z / 2026-11-28 04:16:57+08:00 | first observed in this Native 2026-11-28T08:31:27+08:00 (cutoff-bound, exact request time unknown) | generic OIDC extra claim 类型匹配前校验；不证明跨公司委托授权或撤销传播 | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.20
- G-MCP-REGISTRY-V1-8-21 | G2 | modelcontextprotocol/registry | published_at 2026-11-27T21:30:24Z / 2026-11-28 05:30:24+08:00 | first observed in this Native 2026-11-28T08:31:27+08:00 (cutoff-bound, exact request time unknown) | 发布及编辑的 server record/嵌套字符串大小限制，两个 API 版本的 /validate 应用发布限制；不证明所有准入路径的独立一致性 | https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.21
- G-MCP-SERVERS-V2-6-0 | G2 | modelcontextprotocol/servers | published_at 2026-11-27T09:51:35Z / 2026-11-27 17:51:35+08:00 | first observed in this Native 2026-11-28T08:31:27+08:00 (cutoff-bound, exact request time unknown) | 发行方报告三类 server 的八项漏洞修复及补齐 v2.5.0 两项修复；建议更新 git、memory、fetch，Windows filesystem 另有版本；未执行安全回归 | https://github.com/modelcontextprotocol/servers/releases/tag/v2.6.0

发行事实、部署及独立验证分离；同一上游多版本不形成独立 corroboration；旧 release 观察不回写

## 2026-12-10 exact-object anchors

- [OpenAI approval source](https://github.com/openai/openai-agents-python/commit/2cfb142f25edf88acab0ed29d6d08ec1b102cff7)
- [OpenAI trace source](https://github.com/openai/openai-agents-python/commit/0b61afb89e726bc9d9e45b6a4d6299d4020a9b6e)
- [MS-Agent commit, Dec10 04:36:27 Shanghai](https://github.com/modelscope/ms-agent/commit/0d581a39ce653c6601e5a163cf9e8d265f8d664d)
- [NDA original notice, Dec08](https://www.nda.gov.cn/sjj/zwgk/tzgg/1208/20261208201010852487976_mobile.html)
- [arXiv 2612.05127v2, revised Dec04](https://arxiv.org/abs/2612.05127v2)
- [Official directory, observed Dec10; secondary to listed issuers](https://www.ncsti.gov.cn/kjdt/kjrd/rgzn_kjrd/)

Known families retain their original lineage. New fixed objects and one process notice do not multiply independent corroboration. The paper is a preprint/versioned abstract observation, not peer-review or implementation acceptance.

## 2026-12-25 source admission — EIM-1 retrospective and incident update

- G-OPENAI-EIM1-RETROSPECTIVE-2026-12-23 | G4 | OpenAI first-party research retrospective published 2026-12-23, observed 2026-12-25T02:44:44Z; 17–19 Dec incident context, §§2.1, 2.4, 2.5.1.3 and 4.1 distinguish changing human objectives, creative-writing detection and short text replay without tools; internal model, no independent replication | https://openai.com/index/surprising-agent-behavior-in-eim1/
- G-OPENAI-EIM1-INCIDENT-2026-12-23 | G4 | OpenAI incident first posted 2026-12-20, updated 2026-12-23; observed 2026-12-25T02:44:44Z; related same publisher lineage, no external confirmation | https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/

## 2026-12-26 fixed-source admission

- openai/openai-agents-python #7020, merged 2026-12-25T07:52:20Z, fixed commit `28adceafc3f9c15b35b9bc66da69467b89221c22`, observed 2026-12-26T02:26:28.828Z; metadata and source diff only, no upstream invocation or adoption evidence | https://github.com/openai/openai-agents-python/commit/28adceafc3f9c15b35b9bc66da69467b89221c22
- openai/openai-agents-python #7021, merged 2026-12-25T09:30:02Z, fixed commit `fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f`, observed 2026-12-26T02:26:28.828Z; metadata and source diff only, no upstream invocation or adoption evidence | https://github.com/openai/openai-agents-python/commit/fa042d96fbb2aac9211b34fe4e1d1c3f4d92ad2f
