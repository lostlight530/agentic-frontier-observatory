# Presentation Layer / 展示层

## Recorded-state parsing / 记录状态解析

Daily discovery accepts canonical local dated Markdown links in both tables and bullet checkpoints; directory links, external URLs and prose dates do not count. Monthly checkpoint headings and both heading/bullet hypothesis formats are supported. Link presence is discovery evidence, not original Native execution credit.

Weekly state is read from explicit recorded headings or state fields, including `Weekly FINAL` and `W48 FINAL`; the reader does not infer closure from today's date. The first explicit current state takes precedence over retained later-in-file historical checkpoints. An unrecognized hypothesis state is `UNVERIFIED`, never an invented `OPEN` state. This parser does not close or rewrite any research record.

页面只投影原文明确记录的状态，无法识别时保留未核实，不根据日历或缺省值替周报结算

This directory is the **read-only web projection** for `agentic-frontier-observatory`.

It does not create a second research database and does not own Daily, Weekly, Monthly, Source Registry, Watchlist, workstream, evidence, maturity, or correction state.

## Projection contract

Authority remains:

```text
current merged main + current observatory contract
> SOURCE_REGISTRY / source policy
> watchlist + canonical Weekly
> latest Daily + relevant history
> current verified external evidence
> historical reports
> this presentation layer
```

The frontend may project the latest repository-native observation date, owning Weekly/Monthly states, F1–F7 handoffs from the latest Daily pack, open Watchlist questions, admitted Source Registry rows, and a bounded Twin Observatory lens. Every projected surface links back to its repository source.

The frontend must not infer an unrecorded transition date, convert source presence into claim truth, manufacture a maturity or hypothesis state, rank Global against China, write back to research surfaces, or treat rendering/fetch success as scientific validation.

If a canonical source cannot be read, the interface shows `UNAVAILABLE` rather than synthesizing replacement state.

## Implementation

The site is dependency-free static HTML/CSS/JavaScript. At bootstrap it resolves the public `main` HEAD independently for the primary and twin repositories; a failed HEAD lookup may use that repository's configured pinned fallback revision, explicitly labelled as such. Canonical Markdown reads for each repository use its own resolved SHA; the two snapshots need not share a time or revision. The reader requires the integrated Daily and Source Registry for a repository context; unavailable Weekly, Monthly or Watchlist sources and missing primary workstream files retain their own unavailable states. An unavailable twin does not invalidate a readable primary context. The 15-minute minimum interval for HEAD rechecks limits polling; newer revisions are reported without hot-replacing the pinned projection. The existing [projection parser tests](../tests/projection-parser.test.cjs) cover the fallback label, watchlist failure and primary Daily failure, not live platform availability.

No repository-specific GitHub Actions workflow is required by this presentation layer. For GitHub Pages, the intended publishing source is `main` + `/docs`; enabling or changing Pages is a repository setting and remains separate from research truth.

## Display bounds / 展示容量

- **Timeline:** at most the 14 latest distinct local Daily date links from one discovered monthly index, shown in ascending date order and linked to the pinned repository revision; not a cross-month history or count of completed executions
- **Owning-week calendar / 所属周日历：** Seven ISO dates containing the latest discovered Daily, including a cross-year week. Links come only from that pinned monthly index or canonical Daily links in the pinned owning Weekly. Explicit date-specific PARTIAL_DAY / NOT_DUE / UNAVAILABLE / BLOCKED labels come from the latest Daily Status, the first explicit Weekly retained-date coverage field, or a matching dated facet-table Status; otherwise only linked/unlinked navigation is shown. Coverage text is retained verbatim; no completion rate or inferred date status. 所属周跨年仍以 ISO 周为准；无链接不等于缺失或成功，状态只投影源文档明确字段
- **Workstream reader / 分面阅读：** Select a native labelled workstream button to read its latest pinned pack excerpt and original source link; unavailable pack readings stay unavailable. All other evidence and source boundaries remain unchanged. 分面选择不改变任何科研责任、结算状态、历史或证据
- **Watchlist:** in parsed row order, at most 12 rows whose `Status` contains OPEN or STRENGTHENED as a whitespace/slash-separated token, excluding any CLOSED token; only the first four columns are displayed
- **Source Registry:** trim and lowercase the query, match the resulting text against the joined parsed cells, and display the first 40 matching rows in source order (empty query matches all parsed rows); the interface reports truncation when there are more. The Markdown parser treats the first pipe-delimited row as the header and admits later non-separator rows of equal width
- The full Registry link is pinned to the projection revision; separate dated notes and tables of different widths are not represented by this filter. When the revision is unavailable, the link is labelled live and unverified
- These are display and parser boundaries, not research inclusion criteria: an omitted or unparsed row is not proof of absence or an evidence gap. Consult the linked [Daily indexes](../reports/daily/), [Watchlist](../watchlist/ACTIVE.md) and [Source Registry](../SOURCE_REGISTRY.md) for the actual records

## Accessibility

The presentation uses native HTML landmarks and table semantics, visible keyboard focus, system light/dark preferences, and `prefers-reduced-motion`. Visual color is redundant with text labels for evidence and state.

## Visual identity

The UI deliberately avoids inheriting the older Google-colored Welcome portal skin or imitating an AI-vendor product surface. Its design vocabulary is derived from observatory functions: observation boundaries, source identity, lifecycle state, evidence class, time, uncertainty, and revision.

## Navigation

[Canonical repository navigation](NAVIGATION.md) provides a finite map of current authority, observation surfaces, and historical boundaries without creating a second research database.
