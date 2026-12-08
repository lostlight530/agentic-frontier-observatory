# F5 Evaluation / Governance — 2026-12-08

## Finding / 发现
Status: COUNTEREVIDENCE
An opt-in tracing callback may precede a guardrail or approval block, and a resumed span can reuse a call ID. trace_include_sensitive_data=False does not make the ID non-sensitive.

## Evidence custody / 证据身份
Observation: 2026-12-08 Asia/Shanghai AS_OF, not a full-day-final census
Producer: Codex / GPT_NATIVE / HUMAN_REQUESTED
- [OpenAI delegated input-guardrail change](https://github.com/openai/openai-agents-python/commit/3803b782ef9be56c9b1d68f42e340b0e8fbb3f7a), 2026-12-07T20:28:59Z / Dec08 Shanghai; pinned implementation and test source, tests inspected not executed here.
- [OpenAI opt-in tool-call tracing](https://github.com/openai/openai-agents-python/commit/82a58166a54666fd5c9db9b0667d82bd40371ef2), 2026-12-07T23:10:57Z / Dec08 Shanghai; same publisher, not independent corroboration.
- [Anthropic SDK 2.18.0 release source](https://github.com/anthropics/anthropic-sdk-python/commit/c7000d81a2ebb2c449b4b46d4aa70718e1ee5df5), 2026-12-07T18:34:26Z; second publisher addressing different propositions, changelog not runtime evidence.

## Continuity and counterevidence / 承接与反证
Authoritative sink receipts, exact invocation identity and policy/time evidence are needed, not a callback counter.
Previous [Dec07 facet](../2026-12-07/F5-evaluation-governance.md) retains its own cutoff.
A fresh access is not necessarily a new event, independent publisher or observed implementation.

## Handoff / 交接
One facet of one integrated Daily; no external project execution or deployment.
W50 and December OPEN; no new experiment or maturity promotion from repeating sources.
