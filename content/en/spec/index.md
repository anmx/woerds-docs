# wörds language pack specification

wörds learns from language packs: words, verb forms and lections in a `.linguapack` file. This specification describes
that format completely, so that packs can be made and edited outside the app, in a web app, a desktop editor or a
converter from other formats.

## Contents

| Document | What it is for |
| --- | --- |
| [Language pack format, version 2](/en/spec/v2/language-pack-format) | The specification: archive, files, manifest, content types, rules, updates, editable packs, repository index |
| [Issue codes](/en/spec/v2/issue-codes) | Every validation code with its severity, meaning and fix |
| [Implementers' guide](/en/spec/v2/implementers-guide) | Advice for building an editor: data model, ids, validation, deterministic archives, publishing, testing |
| [`v2/schema/pack.schema.json`](https://anmx.github.io/woerds-docs/spec/v2/schema/pack.schema.json) | JSON Schema (draft 2020-12) of `pack.json` and of included content files |
| [`v2/schema/index.schema.json`](https://anmx.github.io/woerds-docs/spec/v2/schema/index.schema.json) | JSON Schema of the repository index `lingua-index.json` |
| [`v2/templates/`](https://github.com/anmx/woerds-docs/tree/main/spec/v2/templates) | Example packs to start from, as folders and as archives, and an example index |
| [`v2/conformance/`](https://github.com/anmx/woerds-docs/tree/main/spec/v2/conformance) | Small packs that each test one rule, with the codes a reader reports in [`cases.json`](https://anmx.github.io/woerds-docs/spec/v2/conformance/cases.json) |

Start with section 2 of the specification for an overview, then copy a template.

## Versions

The **format version** is the number packs carry in `formatVersion`. Each format version has a folder of its own:

- `v2/` describes **version 2** (wörds 3.4.0 and later), the current one. It adds the `voice` of dialogue speakers.
  Readers of version 2 read version 1 packs too, and writers use version 2 only for packs with a `voice`.
- `v1/` describes **version 1** (wörds 0.11.1 to 3.3.x) and stays as it is, at revision 1.1, for the packs written in
  version 1 and the apps that read only them.

The specification itself has **revisions**, listed at its end. A revision makes the text clearer or more complete; it
never changes what a valid pack is, unless the app changed, in which case the revision says so.

The specification describes what the app actually does. A test in the app's repository checks this repository: the
schema copy against the generated schema, the templates and conformance cases against the app's validator, and the
issue-code catalogue against the app's codes.

## Building

The archives of the templates and of the archive-level conformance cases, and the template index, are generated from
the folders next to them:

```text
python3 tools/spec/build-spec.py           # write the archives and the index
python3 tools/spec/build-spec.py --check   # check that they are up to date (CI)
```

The HTML pages are built with the rest of the site: `python3 tools/docs/build-manual.py`.

## Licenses

- The specification text (the Markdown and HTML pages in `spec/`) is licensed under the
  [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/)
  (CC BY 4.0). See [LICENSE](https://github.com/anmx/woerds-docs/blob/main/spec/LICENSE).
- The schemas, the templates (including their pictures) and the conformance cases are dedicated to the public domain
  under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): copy them into your own software without
  conditions. See [`v2/schema/LICENSE`](https://github.com/anmx/woerds-docs/blob/main/spec/v2/schema/LICENSE).

Questions and corrections are welcome as issues in [anmx/woerds-docs](https://github.com/anmx/woerds-docs/issues).
