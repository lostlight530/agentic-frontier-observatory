# Year-partitioned event storage

[2026.jsonl](2026.jsonl) is the retained source-backed event/observation ledger (77 rows at the 2026 custody baseline). Every row has an event identifier, category, source, status and observation date; unknown event dates are not inferred. The year's partition identifies the observation year, not the event date. This is selective coverage, not a count of Daily reports

[Admission and correction contract](../../METHODOLOGY.md#selective-event-ledger--选择性事件账本) · [Canonical Daily](../../reports/daily/README.md)

Only admit a qualifying recorded observation or attributed correction; the original rows are unchanged. A 2027 JSONL file is not pre-created; this README is documentation, not an event row
