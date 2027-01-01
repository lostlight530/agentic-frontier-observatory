# Selective structured event ledger

The event ledger registers selected durable source-backed events and observations, separately from comprehensive Daily indexes and Special file counts. [Methodology](../METHODOLOGY.md#selective-event-ledger--选择性事件账本) owns admission, identity and forward correction

- [Event ledger directory](events/README.md)

The ledger is not a daily production task. Add an observation only when an actual source-backed qualifying record is retained; create a new year partition only at that event
