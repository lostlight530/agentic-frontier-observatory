# Release and Archival Policy

This repository treats `main` as the current repository state and release tags as immutable point-in-time snapshots.

## Policy

- Create a release or tag only from a reviewed and merged `main` revision.
- A release records a historical snapshot; it does not override later repository state, governance, contracts, or evidence.
- Release identifiers may be repository-specific. Do not invent a semantic version where the repository has not established one.
- Add `version`, `date-released`, DOI, SWHID, or other archival identifiers to citation metadata only after those identifiers actually exist.
- Do not rewrite historical tags or releases to reflect later corrections; publish a new release or correction record instead.
- Archive externally only after the release snapshot and its metadata have been validated.

For current repository truth, follow the repository's native implementation, evidence, governance, and recovery surfaces rather than citation or archival metadata.

## Initial archived software publication — 2026-09-16

The repository has a public Zenodo software publication dated **2026-09-16**.

- Software-family concept DOI: [10.5281/zenodo.22791334](https://doi.org/10.5281/zenodo.22791334)
- Initial archived version DOI: [10.5281/zenodo.22791335](https://doi.org/10.5281/zenodo.22791335) — [`v2026.09-open-research-baseline`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.09-open-research-baseline)
- Code repository: `https://github.com/lostlight530/agentic-frontier-observatory`

The concept DOI identifies the software family; the version DOI identifies the initial archived software publication, not a moving identifier for every later `main` revision. Later repository changes must not be represented as part of that archived version unless included in a separately identified archival release.

A future archived release should preserve this record as point-in-time publication history and use its own confirmed release metadata. DOI presence, citation metadata, or archival availability does not by itself establish source truth, hypothesis support, current-state correctness, scientific validity, or reproduction.

## Verified archived version lineage (2026-10-10)

The September 16 publication described above is the **initial archival snapshot**; it is not the only release now registered under this software concept. The citation/CodeMeta DOI `10.5281/zenodo.22791334` is the **concept DOI**, not the DOI for the latest specific release.

| Archived release | Published/release date | Immutable version DOI |
| --- | --- | --- |
| `v2026.09-open-research-baseline` | 2026-09-16 | [`10.5281/zenodo.22791335`](https://doi.org/10.5281/zenodo.22791335) |
| `v2026.09-natural-month-close` | 2026-09-30 | [`10.5281/zenodo.23068352`](https://doi.org/10.5281/zenodo.23068352) |
| `v2026.10-open-research-production-framework` | 2026-10-04 | [`10.5281/zenodo.23137214`](https://doi.org/10.5281/zenodo.23137214) |

The October GitHub release [`v2026.10-open-research-production-framework`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.10-open-research-production-framework) reports `published_at=2026-10-04T13:00:29Z`. These identifiers are confirmed public release/DOI records, **not a claim that present `main` was frozen in that snapshot**. The existing `CITATION.cff` September 16 date remains a recorded archival baseline; do not silently rewrite it into a present-day retrieval or publication date. This documentation note creates **no new software release, DOI, prospective observation, or evidence of external research adoption**. The [independent identity audit](https://github.com/lostlight530/research-software-identity-audit) observes ten fixed software objects and remains an external control repository, not an eleventh research sample.

## Archived checkpoint — 2026-10-14

The fourth archived version is [v2026.10-fourteen-day-evidence-checkpoint](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.10-fourteen-day-evidence-checkpoint).

- Version DOI: [10.5281/zenodo.23365543](https://doi.org/10.5281/zenodo.23365543)
- GitHub `published_at`: `2026-10-14T11:15:53Z`
- Tagged source commit: [`7ed79d8870a449262ee7167be6694bcd6b412a62`](https://github.com/lostlight530/agentic-frontier-observatory/tree/7ed79d8870a449262ee7167be6694bcd6b412a62)
- Software-family concept DOI: [10.5281/zenodo.22791334](https://doi.org/10.5281/zenodo.22791334)

Use the version DOI for this exact checkpoint and the concept DOI for the software family. `CITATION.cff` and CodeMeta retain the family identifier and recorded September 16 baseline date. Later changes to `main` belong to subsequent repository state; the checkpoint tag remains unchanged.

## Source-to-stage and citation identity / 信源到阶段与引用身份

**中文**：科研日报、周报、月报与 Release 是不同证据对象；观察日期不等于产品发布或实际部署日期；GitHub release tag 是冻结的软件修订，Zenodo concept DOI `10.5281/zenodo.22791334` 标识版本家族，version DOI 标识具体发行；复现时引用确切源码 revision、取得时间、执行环境和实际收据，阶段页面不能仅凭 DOI 声称已归档或已独立验证

**English**: Daily, Weekly, Monthly research and releases are different evidentiary objects. Observation time is not deployment time. A release tag fixes a revision; Zenodo concept DOI `10.5281/zenodo.22791334` denotes the software family and a version DOI the archived release. Reproduction cites exact revision, retrieval time, environment and actual receipts. Stage cards are not validated or archived merely by displaying the concept DOI

## Open-science reuse and research records

- Cite the software family through [CITATION.cff](CITATION.cff) or [CodeMeta](codemeta.json); cite the version DOI above when a result depends on this checkpoint.
- Use the linked tagged source commit for code inspection and retrieval, and record the revision, environment, procedure and observed result when performing a rerun.
- Follow [OPEN_RESEARCH.md](OPEN_RESEARCH.md) and the repository-native research contracts; use [RESEARCH_TEMPLATE.md](RESEARCH_TEMPLATE.md) for a new bounded research record where a more specific native template does not apply.
- Reuse repository-owned material under [LICENSE](LICENSE), preserve [authorship attribution](AUTHORS), and submit changes through [CONTRIBUTING.md](CONTRIBUTING.md).
- Keep later findings and corrections in new dated records so the archived checkpoint remains recoverable.


## Archived checkpoint — 2026-11-10

The November 10 archived repository snapshot is `v2026.11-ten-day-evidence-checkpoint`. See [current GitHub Releases](https://github.com/lostlight530/agentic-frontier-observatory/releases) for newer tags; the GitHub release list does not by itself verify a Zenodo archive or version DOI.

- GitHub Release: [v2026.11-ten-day-evidence-checkpoint](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.11-ten-day-evidence-checkpoint)
- GitHub release published: `2026-11-10T14:40:36Z`
- Tagged source commit: [`6d2a6c1f3f078afa5d02adc27f02f2a23761b6f7`](https://github.com/lostlight530/agentic-frontier-observatory/commit/6d2a6c1f3f078afa5d02adc27f02f2a23761b6f7)
- Zenodo exact-version record: [10.5281/zenodo.24112468](https://doi.org/10.5281/zenodo.24112468)
- Software-family concept DOI: [10.5281/zenodo.22791334](https://doi.org/10.5281/zenodo.22791334)

The Zenodo version record identifies the exact GitHub tag as its source reference. This is an immutable 2026-11-10 snapshot; subsequent changes on `main` are not part of this archive. The concept DOI remains the software-family identifier and is intentionally distinct from the version DOI.

## Additional verified archived versions — through 2026-12-20

The five release identities below complete the ten version records currently linked from the [DataCite software-family record](https://api.datacite.org/dois/10.5281/zenodo.22791334). Each exact-version record identifies the family by `IsVersionOf`, and identifies its corresponding GitHub tag by `IsSupplementTo`; the remote tag refs were also checked. Dates below are DataCite Issued dates, not new research observation or deployment dates.

| Tagged source release | DataCite Issued date | Version DOI |
| --- | --- | --- |
| [`v2026.10-30-evidence-snapshot`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.10-30-evidence-snapshot) | 2026-10-30 | [`10.5281/zenodo.23811387`](https://doi.org/10.5281/zenodo.23811387) |
| [`v2026.11-twenty-day-evidence-checkpoint`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.11-twenty-day-evidence-checkpoint) | 2026-11-20 | [`10.5281/zenodo.24387220`](https://doi.org/10.5281/zenodo.24387220) |
| [`v2026.11-30-evidence-checkpoint`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.11-30-evidence-checkpoint) | 2026-11-30 | [`10.5281/zenodo.24683503`](https://doi.org/10.5281/zenodo.24683503) |
| [`v2026.12-10-d10-as-of-evidence-checkpoint`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.12-10-d10-as-of-evidence-checkpoint) | 2026-12-10 | [`10.5281/zenodo.25039002`](https://doi.org/10.5281/zenodo.25039002) |
| [`v2026.12-20-d20-as-of-evidence-checkpoint`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.12-20-d20-as-of-evidence-checkpoint) | 2026-12-20 | [`10.5281/zenodo.25440796`](https://doi.org/10.5281/zenodo.25440796) |

This is a documentation update to the release lineage, not a new archive, release, or claim that every intervening `main` revision has been archived.

## Latest verified archived checkpoint — 2026-12-31

The eleventh archival release is [`v2026.12-31-evidence-snapshot`](https://github.com/lostlight530/agentic-frontier-observatory/releases/tag/v2026.12-31-evidence-snapshot), published 2026-12-31T08:19:44Z. The [exact tag reference](https://api.github.com/repos/lostlight530/agentic-frontier-observatory/git/ref/tags/v2026.12-31-evidence-snapshot) resolves to [`46dfdee4a013dc77c62f6850bcd298a2a76cc304`](https://github.com/lostlight530/agentic-frontier-observatory/commit/46dfdee4a013dc77c62f6850bcd298a2a76cc304).

- Version DOI: [10.5281/zenodo.25827048](https://doi.org/10.5281/zenodo.25827048)
- Concept DOI: [10.5281/zenodo.22791334](https://doi.org/10.5281/zenodo.22791334)
- [DataCite version metadata](https://api.datacite.org/dois/10.5281/zenodo.25827048) and [family metadata](https://api.datacite.org/dois/10.5281/zenodo.22791334) establish the version-family relation and the exact release tag identity

This is the recorded year-end software snapshot, not an annual research task or a natural-week/month settlement. January's subsequent main-branch records are not part of this archived version. Earlier dated release checkpoints retain their original scope; the family CFF and CodeMeta identifiers remain unchanged.
