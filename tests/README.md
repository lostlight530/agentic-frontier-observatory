# Projection parser and changed-owner validation

[projection-parser.test.cjs](projection-parser.test.cjs) verifies static site parsing, date navigation, hypothesis state, source failures and cross-year boundaries against local fixtures and retained research files. [record-owner-check.test.cjs](record-owner-check.test.cjs) verifies the bounded local relationship checker, including valid new dates, additional workstreams and sources, unknown status, explicitly missing links and malformed dates.

Run at repository root:

```sh
node --test tests/projection-parser.test.cjs tests/record-owner-check.test.cjs
node tests/record-owner-check.cjs <base-commit-sha>
```

[Presentation contract](../docs/README.md) · [Site implementation](../docs/app.js)

The PR validation workflow runs these checks for relevant repository changes, without scheduling research, modifying research files, calling external evidence sources or publishing a site.

The changed-owner checker reads the candidate's Git tree and only inspects touched canonical Daily/Weekly/Monthly owners, recognized indexes and explicitly linked Daily facets. It rejects explicit invalid calendar/owner identities and broken recognized local canonical links, not unmentioned future records. New or unfamiliar status values, source coverage differences, metadata differences and differences in facet lists may produce advisory notes; they are not automatic conclusions or blockers. Recognized owner headers are checked only in their leading position; later dates, quoted examples, inline literals and fenced examples do not create owner claims or navigational links. Other header formats are advisory. No fixed workstream, source or file totals are required. The check does not establish external availability, source validity, runtime execution, research acceptance or period settlement.

Update tests when projection logic or explicit canonical research-routing semantics change. A successful workflow verifies these local documentary and parser checks only.
