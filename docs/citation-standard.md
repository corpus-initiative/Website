# Citation standard

The rule: **the owner gets credit first, every time, in the words they asked for.**

## Every dataset must have

| Field (in `source.yaml`) | What it holds |
|---|---|
| `id` | Permanent corpus ID, e.g. `us-ut-census-acs5-b03002-2024`. Never changes, never reused. |
| `owner` | The organization that produced the data, with a link. |
| `license` | SPDX license ID, link to the owner's terms, a short quote of those terms, and `redistribution`: allowed, link-only or ask-owner. |
| `license.required_notice` | Any exact wording the owner requires (Census and UGRC both have one). |
| `citation.text` | The citation, following the owner's own suggested format when they give one. `{retrieved}` is filled with the pull date. |
| `citation.retrieved` | The date we pulled the data. Set automatically by the fetch scripts. |
| `source_url` | The owner's page for this data. |
| `geography`, `time`, `layers`, `groups` | What the data covers. |
| `caveats` | What a user must know before trusting a number (margins of error, old data). |
| `checked` | Who verified the license and links, when, and what exactly they read. |

## Three levels of tracing

1. **Dataset level:** the source card and the generated `README.md`.
2. **File level:** `data/PROVENANCE.json` records the exact request, date, and a
   fingerprint (sha256) of each file, so anyone can prove the file is unchanged.
3. **Row level:** every row of mirrored data carries `corpus_source_id`. If a row
   is copied into a spreadsheet or an AI training set, it still points home.

## How a user should cite

> [Owner's citation, from the card]. Accessed via the Corpus Initiative, ID [corpus id].

## Standards we follow (so other tools understand us)

- **schema.org Dataset** (`dataset.jsonld`): what Google Dataset Search reads.
- **Croissant** (MLCommons): the dataset format machine-learning tools and
  Hugging Face read. Our JSON-LD includes `cr:citeAs`. Full Croissant files
  (with column-level record sets) come when a dataset is mirrored. *Not done yet.*
- **DCAT** (`catalog/dcat.jsonld`): the W3C catalog format used by data.gov and
  government portals.
- **Frictionless Data Package** (`datapackage.json`): lets analysts load the files
  with license and sources attached.
- **CITATION.cff**: GitHub's "Cite this repository" button.
- **SPDX** license IDs; custom terms use `LicenseRef-...`.
