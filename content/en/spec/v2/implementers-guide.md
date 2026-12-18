# Implementers' guide to wörds language packs

Advice for building tools that create and edit wörds language packs: web apps, desktop editors, converters from
spreadsheets or other flashcard formats. This guide is informative. Where it repeats a rule, the
[format specification](/en/spec/v2/language-pack-format) is the authority.

## Contents

- [What an editor does](#what-an-editor-does)
- [Data model](#data-model)
- [Opening packs](#opening-packs)
- [Editing](#editing)
- [Validating](#validating)
- [Writing archives](#writing-archives)
- [Publishing in a repository](#publishing-in-a-repository)
- [Sharing a pack by link](#sharing-a-pack-by-link)
- [Format versions](#format-versions)
- [Testing with the conformance cases](#testing-with-the-conformance-cases)
- [Checklist before a release](#checklist-before-a-release)

## What an editor does

1. **Open** a pack: a `.linguapack` file, a pack folder, or a new empty pack.
2. **Edit** it in a model that holds exactly what the format can express.
3. **Validate** while the user types, with the same rules and codes as the app.
4. **Save** it as a pack folder or as a deterministic `.linguapack` archive, with a higher version.
5. Optionally **publish** it in a repository with an index, or hand it to the app as an editable pack.

## Data model

The format rejects unknown fields, so a model with exactly the fields of the specification loses nothing on a round
trip. Keep in it:

- the manifest fields, including `$schema` if the file had one;
- the sections in their list order, with `order` and `parentId` as written;
- the content blocks in order, and for each block whether it was inline or in which included file, so that saving
  keeps the file layout the author chose;
- blocks of types your editor does not know, as raw JSON, written back unchanged;
- the media files by their paths, and documentation files (`LICENSE`, `NOTICE`, `README.md`) as they are.

Ids are the identity of everything that carries learning progress (section 13 of the specification). Store them as
fields of their own that the user does not edit by accident, not as something derived from a word's text on every
save.

## Opening packs

Users open files from anywhere, so an editor should be as careful as a reader:

- Extract archives into memory or a fresh folder, refuse unsafe entry names, duplicates and zip bombs, and count the
  bytes yourself (section 3 of the specification).
- Accept both stored and deflated entries, and data descriptors on deflated entries.
- Read JSON strictly and report problems with their issue codes, but still show what could be read, so the user can
  repair a broken pack.
- Normalize all text to NFC when you load it. Readers do the same, so a pack that differs only in normalization means
  the same to them.

## Editing

### Ids

- Generate ids for new items once, when they are created, and never change them afterwards. Random ids are the
  safest: the app uses `w` or `l` followed by 12 characters from `a`–`z` and `2`–`7` (60 random bits). Readable ids
  such as `casa` are fine for hand-made packs, as long as they stay the same when the word is corrected.
- Never reuse the id of a deleted item for a different word: if the learner still has progress for it, the new word
  inherits it.
- Validate ids against `^[a-z0-9]+([._-][a-z0-9]+)*$` and at most 100 characters. Ids contain neither `|` nor `/`.
- Choose the pack id once, when the pack is created, with a prefix the author controls, and do not offer to change it
  for published packs.

### Versions

- Raise the version on every save that is meant to be shared, at least the patch number. A pack whose version did
  not change and whose content did replaces the installed one, which is confusing; one with a lower version is
  refused.
- Offer the minor or major number as a choice when items are added or ids change.

### Corrected packs from learners

Since 3.6.0, wörds lets a learner correct the text of a word in an installed pack and **merge** the corrections into a
new pack to share, for example with the author. Such a pack:

- has the same pack id, the same item ids and a higher version the learner chose (wörds suggests the next patch
  number);
- changes only text fields of vocabulary entries: `term`, `translation`, `partOfSpeech`, `gender`, `plural`,
  `example`, `sourceHint`, `targetHint`. An emptied optional field is left out. Pictures, recordings, sections, `tts`
  and every other field stay as they were, unknown fields included;
- keeps the format version and the file layout of the original, its include files too.

An editor that receives one can open it like any pack and compare it with its own copy item by item. Publishing the
corrections with a version above the learner's makes every app take them; the learner's own corrections then drop
away by themselves, because the update already has their text.

### Text

- Count lengths in UTF-16 code units, as the format does: `string.length` in JavaScript, `string.utf16.count` in
  Swift, `string.Length` in C#. Count after NFC normalization.
- Refuse control characters other than tab and line feed. Convert pasted line breaks (`\r\n`, `\r`) to `\n`.
- Trim white space at both ends of every field, and leave optional fields out instead of writing empty strings.
- Show which fields appear where on the card, so authors know what to write (sections 9 and 10 of the
  specification). Hint at the conventions typed answers understand: `,`, `;` and ` / ` separate alternatives, a slash
  inside a word offers a choice, parentheses hold notes.
- Write nouns with their article (`la casa`, `l'acqua`) and fill `partOfSpeech` and `gender`, so the article drill can
  use them.

### Sections

- Prevent cycles when the user moves a section under another one.
- Write an explicit `order` for every section, numbered among its siblings.
- Warn about items without a section, unless the pack is meant to be edited in the app (`user.` id).

### Pictures and recordings

- Convert pictures to PNG or WebP, at most 1,024 pixels on the longer side and at most 1 MiB, without animation and
  without metadata (camera data, location, text chunks).
- Ask for a description of each picture in the source language; screen readers read it.
- Give media files stable, unique names, such as a random id or a content hash, and keep a file's name when it is
  re-saved unchanged.
- Remove media that no entry references any more when you save.

### Editable packs for the app

To hand a pack to the app for further editing, give it an id starting with `user.` and follow section 14 of the
specification: one vocabulary block, at most one section per entry, titles of at most 100 characters, a description
for every picture, and no audio or speech texts (the app drops them). The learner imports the file in the app, and it
becomes an editable pack.

## Validating

Validate in two layers.

**The JSON Schema** ([`schema/pack.schema.json`](https://anmx.github.io/woerds-docs/spec/v2/schema/pack.schema.json), draft 2020-12) checks the structure:
fields, types, required fields, patterns and allowed values. Use a validator that supports draft 2020-12 and
`if`/`then`, such as Ajv (with its 2020 build) in JavaScript, JsonSchema.Net in .NET, `jsonschema` in Python or
networknt's validator on the JVM. For an included file, validate against `#/$defs/contentBlock`. The schemas are
published at `https://anmx.github.io/woerds-docs/spec/v2/schema/`, and the templates name that address in `$schema`,
so text editors such as Visual Studio Code check packs while they are edited.

**The rules the schema cannot express**, implemented in your code with the codes from the
[catalogue](/en/spec/v2/issue-codes):

| Rule | Codes |
| --- | --- |
| NFC normalization, then length and control characters of every string | `syntax.string-too-long`, `syntax.control-character` |
| Blank titles and texts | `manifest.blank-title`, `sections.blank-title`, `vocabulary.blank`, `conjugation.blank`, `dialogues.blank` |
| Primary languages differ; speech locale matches the target language | `manifest.same-languages`, `manifest.tts-language-mismatch` |
| Section ids unique, parents exist, no cycles | `sections.duplicate-id`, `sections.unknown-parent`, `sections.cycle` |
| Item ids unique within a block and across blocks of a type | `vocabulary.duplicate-entry`, `conjugation.duplicate-verb`, `conjugation.duplicate-id`, `dialogues.duplicate-dialogue`, `dialogues.duplicate-speaker`, `content.duplicate-item` |
| References to sections, tenses, persons and speakers exist | `vocabulary.unknown-section`, `conjugation.unknown-section`, `conjugation.unknown-tense`, `conjugation.unknown-person`, `dialogues.unknown-section`, `dialogues.unknown-speaker` |
| Dialogues: two speakers, 2 to 12 lines of at most 200 code points, gaps in the line, 2 to 4 options with a valid answer | `dialogues.speaker-count`, `dialogues.line-count`, `dialogues.line-too-long`, `dialogues.gap-not-in-line`, `dialogues.question-options`, `dialogues.question-answer` |
| Speaker voices only in version 2 packs, also as `null`; write version 1 when no speaker has a voice. The allowed values `female` and `male` are in the schema too, but readers report them with their own code | `syntax.schema`, `dialogues.invalid-voice` |
| A block that makes cards, not only dialogues | `content.no-supported-type` |
| One conjugation per tense, one form per person | `conjugation.duplicate-tense`, `conjugation.duplicate-form` |
| Warnings that help authors | `vocabulary.duplicate-term`, `vocabulary.no-section`, `vocabulary.no-image-description`, `vocabulary.description-without-image`, `conjugation.no-section`, `conjugation.generated-prompt`, `conjugation.incomplete-grid`, `manifest.missing-license` |
| Files: allowed names, paths, existence, kind, signature, size, picture headers | `files.*` |
| Archives | `archive.*` |

Show issues next to the field their path points to, and use the codes, not the English messages, for your own texts.
Treat warnings as things to fix before publishing: the app's own packs have none.

## Writing archives

Write the archive the way the app does, so the same pack always gives the same bytes:

1. Collect the files: `pack.json`, the included files, the referenced media, the documentation files. Nothing else.
2. Sort them by path.
3. For each file, write an entry with that path, the date 1980-01-01 00:00, no extra fields and no comment. Deflate
   `.json` files at the highest level; store every other file, with its size and CRC-32 in the local header.
4. Write no directory entries and no archive comment.

In Python, with only the standard library:

```python
import zipfile

def write_pack(files, target):
    """files: {path: bytes} of the pack; writes a deterministic .linguapack."""
    with zipfile.ZipFile(target, "w") as archive:
        for path in sorted(files):
            info = zipfile.ZipInfo(path, date_time=(1980, 1, 1, 0, 0, 0))
            info.create_system = 0
            info.external_attr = 0
            json_file = path.lower().endswith(".json")
            info.compress_type = zipfile.ZIP_DEFLATED if json_file else zipfile.ZIP_STORED
            archive.writestr(info, files[path], compresslevel=9)
```

[`tools/spec/build-spec.py`](https://github.com/anmx/woerds-docs/blob/main/tools/spec/build-spec.py) builds the
templates this way.

Other platforms have zip libraries with different defaults. Whatever you use, check its output:

- Stored entries must not use a data descriptor. Writers that stream often set one (bit 3 of the general purpose
  flags) for every entry; the app's streaming reader rejects it on stored entries. Write to a file or memory buffer
  that allows seeking, or choose an option that writes sizes up front.
- Timestamps, permissions and extra fields (such as extended timestamps or Unix ids) make archives differ between
  machines. Set them to fixed values or turn them off.
- Deflated bytes may differ between zlib versions and compression libraries. That is fine: the content stays the same,
  only the checksum in an index changes.

A quick check of an archive's entries, in Python:

```python
import zipfile

def archive_problems(path):
    problems = []
    for info in zipfile.ZipFile(path).infolist():
        if info.compress_type not in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED):
            problems.append(f"{info.filename}: compression method {info.compress_type}")
        if info.compress_type == zipfile.ZIP_STORED and info.flag_bits & 0x08:
            problems.append(f"{info.filename}: stored entry with a data descriptor")
        if info.flag_bits & 0x01:
            problems.append(f"{info.filename}: encrypted")
    return problems
```

## Publishing in a repository

A content repository on GitHub holds the archives and a `lingua-index.json` in one folder (or below it):

```text
packs/
  lingua-index.json
  de-it/home.linguapack
  en-es/minimal.linguapack
```

1. Validate every pack; publish none with errors, and preferably none with warnings.
2. Write the archives deterministically.
3. Generate the index from the archives as they will be committed: id, path relative to the index, version, format
   version, SHA-256 and size of the file, languages, sorted content types, title, description. Sort the entries by id.
4. Commit the archives and the index together. The app reads the index from the branch the learner chose; a pack whose
   checksum does not match the index is refused.

Learners add the repository in the app as a source with owner, repository, branch and folder. The
[template index](https://anmx.github.io/woerds-docs/spec/v2/templates/lingua-index.json) and the [index schema](https://anmx.github.io/woerds-docs/spec/v2/schema/index.schema.json) show the format.

## Sharing a pack by link

Since wörds 3.1.0 a pack can be loaded from any HTTPS address, typed in or read from a QR code. This adds nothing to
the format: the file at the address is an ordinary `.linguapack` archive, checked like any other. What the app expects:

- The QR code holds only the address, as text. It starts with `https://`, names the host by name (no IP address, no
  `localhost` or other name of a local network), holds no user name or password, and is at most 2,048 characters long.
  Shorter addresses make smaller codes that read more reliably from a screen.
- The server answers with the archive itself; up to five redirects are followed, each to HTTPS again. TLS 1.2 or 1.3
  is required. The app sends no cookies and no credentials, so the file must be public.
- An optional fragment `#sha256=<64 hex digits>` pins the archive: the app refuses a file with another SHA-256. The
  server never sees the fragment. It applies to the first install only; later updates from the same address are
  checked by pack id and version instead.
- For updates, serve the same address with a higher version and, ideally, an `ETag` or `Last-Modified` header: the app
  then asks with `If-None-Match` or `If-Modified-Since` and downloads nothing when the file is unchanged. Changing the
  content without raising the version is refused (`download.changed-without-version`).
- A link only adds a pack or updates the pack installed from that same address. An id that is already installed from
  elsewhere is refused (`import.link-takeover`), and an archive with a `user.` id always becomes a new editable copy.

A pack in a public GitHub repository can be shared as its raw address, for example
`https://raw.githubusercontent.com/<owner>/<repo>/<branch>/packs/de-it/home.linguapack#sha256=<sha256 from the index>`.
A repository folder as a whole is shared as `https://github.com/<owner>/<repo>/tree/<branch>/<folder>`; the app then
offers to add it as a source. When the branch name contains a slash, the app adds `#ref=<branch>` so the boundary
between branch and folder stays clear.

## Format versions

Format version 2 adds one optional field, the `voice` of dialogue speakers. An editor written for version 1 needs
these changes, and nothing else:

1. **Open both versions.** Accept `formatVersion` 1 and 2 with the same model. Refuse a higher value with
   `format.unsupported-version`, and report `syntax.schema` for a `voice` in a version 1 pack, as readers do: once
   per speaker, at the field, also in included files and also for `null`, and go on checking the rest.
2. **Add the field to the model.** A speaker has an optional `voice`: `female`, `male`, or not set. Not set is a value
   of its own: keep it, do not fill in a default, and write no field for it, never `null`. A `null` read from a
   version 2 pack is not set.
3. **Let the user choose.** Offer the three choices per speaker, for example as a segmented button
   *Not set · Female · Male*. Offering only these values makes `dialogues.invalid-voice` impossible; still report it
   for packs opened from elsewhere. Do not guess the voice from a name without asking: names do not say how a person
   sounds, and a wrong guess is worse than none.
4. **Compute the format version when saving.** Write `2` if any speaker of any `dialogues` block has a `voice`, and `1`
   otherwise. Include dialogue blocks in included files and blocks kept as raw JSON. Do not store the version as a
   setting of the pack or copy it from the opened file: removing the last `voice` makes the pack version 1 again. A
   `null` read from a file counts as not set and is not written back.
5. **Tell the user before a pack becomes version 2.** Apps before wörds 3.4.0 refuse it with
   `format.unsupported-version`; learners who installed an earlier version keep it until they update the app. A short
   note where the first voice is chosen, and a line in the save summary, are enough.
6. **Keep indexes in step.** The `formatVersion` of an index entry is the version of the archive it points to. Write
   it from the saved archive, never from the editor's state, so that an index never offers a version 2 pack as
   version 1.
7. **Leave `minAppFormatVersion` out.** It is reserved; a value above 2 makes the app report `format.app-too-old`.
   When an opened pack has it, keep a value of 1 or 2 or drop it; readers treat both like a missing field. Do not
   raise it, and do not add it for version 2 packs: `formatVersion` 2 is enough.

Test with the version 2 conformance cases: `valid/dialogues-voice`, `valid/dialogues-voice-null`,
`invalid/dialogues-invalid-voice`, `invalid/dialogues-voice-in-format-1`, `invalid/dialogues-voice-in-format-1-include`
and `invalid/dialogues-voice-null-in-format-1` cover the field, and the version 1 cases are all part of version 2. A writer test
that saves each version 1 template unchanged must still produce version 1.

If you copy the specification into your repository, pin it to a tagged commit of
[anmx/woerds-docs](https://github.com/anmx/woerds-docs) (version 2 is first in tag `3.4.0`) and copy from `spec/v2`.
The version 1 files stay at `spec/v1` unchanged, but they do not know the `voice` field.

## Testing with the conformance cases

[`conformance/cases.json`](https://anmx.github.io/woerds-docs/spec/v2/conformance/cases.json) lists small packs, each with the result the app's validator gives
for it:

```json
{
  "path": "invalid/sections-cycle",
  "stage": "read",
  "valid": false,
  "errors": ["sections.cycle", "sections.cycle"],
  "warnings": [],
  "description": "Two sections that are each other's parent; both are reported."
}
```

- `path` is a pack folder or a `.linguapack` file below `conformance/`.
- `errors` and `warnings` are the codes reported, as a sorted list; a code appears once per issue.
- `stage` says where the codes come from: `archive` (extracting the archive), `read` (validating the pack) or
  `import` (installing it: ids across blocks). For an `import` case, validation alone reports no error.

Use them in three ways:

- **Validator**: for each case, compare the codes your validator reports with the listed ones. Some codes cannot be
  shown by a small committed file, such as the size and file count limits; test those with generated input.
- **Reader**: every case listed as valid must open without errors; every invalid one must be refused.
- **Writer**: open each valid case and each template, save it without changes, and check that the result is valid and
  has the same content (compare the parsed JSON, not the bytes).

The cases are kept in step with the app by a test in the app's repository, so their codes are what the app reports.

## Checklist before a release

- Every template opens, saves unchanged, and validates without warnings.
- Your validator gives the listed codes for every conformance case.
- Saved archives have sorted entries, fixed dates, stored media, deflated JSON, no data descriptors on stored entries,
  and no files other than the allowed ones (no `.DS_Store`).
- Ids of existing items never change on save, and new ids never repeat old ones.
- Every save meant for sharing raises the version.
- The saved `formatVersion` is 2 exactly when a speaker has a `voice`, and 1 otherwise.
- Strings are NFC, trimmed, at most 1,000 UTF-16 units, without control characters other than tab and line feed.
- Pictures are at most 1 MiB and 2,048 pixels, still, without metadata, and described.
- A pack exported from your tool imports in the app: open the language packs (the box icon in the library, or
  Settings → Language packs) and choose *Import file* (see the [user guide](/en/user-guide#language-packs)).
