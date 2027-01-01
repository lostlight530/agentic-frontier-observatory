# Projection parser validation

[projection-parser.test.cjs](projection-parser.test.cjs) verifies static site parsing, date navigation, hypothesis state, source failures and cross-year boundaries against local fixtures and retained research files. Run at repository root:

```sh
node --test tests/projection-parser.test.cjs
```

[Presentation contract](../docs/README.md) · [Site implementation](../docs/app.js)

Update tests when projection logic or explicit canonical research-routing semantics change. Passing tests cover these local checks, not upstream platform availability or research validation
