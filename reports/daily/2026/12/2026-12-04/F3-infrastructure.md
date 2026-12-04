# 2026-12-04 F3 — Infrastructure

- Native identity: global-native-daily-20261204 / facet F3.
- Producer: Codex; Asia/Shanghai; bounded AS_OF source cut after 2026-12-04T04:12:59Z.
- Original early-cut state: UNKNOWN.
- This facet is coverage within one integrated Daily, not a separate producer.

## Observation
Client retry settings do not establish compute capacity, receiver deduplication availability or infrastructure adoption.

## Source and proposition authority
- [Credential handoff documentation #6403](https://github.com/openai/openai-agents-python/pull/6403), ed34a51e2e57b80efa90161a9b7446a7de4919ac, 2026-12-04T04:12:59Z.
- [Retry effects documentation #6404](https://github.com/openai/openai-agents-python/pull/6404), 64a782fc1a22f5426959a085c0ed48d650208e42, 2026-12-04T04:12:55Z.
- One publisher; documentation source authority only, no SDK runtime/test/deployment observed.

## Counterevidence and missing coverage
Different client objects can share credentials; changing labels does not establish authority isolation.
Repeated calls can reuse or change effect keys; only the receiving service can enforce a stated deduplication rule.
No external project was run, benchmark reproduced, policy transition verified or production effect observed.
Missing source coverage remains UNKNOWN rather than a positive no-change assertion.

## Judgment and handoff
UNKNOWN: Client retry settings do not establish compute capacity, receiver deduplication availability or infrastructure adoption.
Existing W49/December hypotheses remain OPEN. Source existence does not prove adoption, compliance, scientific validity or independent replication.
[Integrated Daily](../2026-12-04.md); [facet index](README.md).

## Later Dec04 correction

- Observation cutoff: 2026-12-04T08:09:48Z; current disposition: EXTERNAL_CLAIM / NOT_INDEPENDENTLY_VERIFIED.
- [Pinned model/source evidence](SOURCE_SUPPLEMENT.md) supplements the original collection, not an external benchmark execution.
- Original early-cut text above remains historical; current source facts are not UNKNOWN solely because earlier collection omitted them.
- No extra Daily, producer, replication or weekly closure credit.
