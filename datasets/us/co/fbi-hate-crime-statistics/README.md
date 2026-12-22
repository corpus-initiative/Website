---
pretty_name: Colorado hate crime incidents by bias, 1991 to 2025 (FBI Hate Crime Statistics)
license: other
tags:
- civic
- social
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-fbi-hate-crime
license_name: licenseref-us-government-public-domain
license_link: https://catalog.data.gov/dataset/hate-crime-statistics
---

# Colorado hate crime incidents by bias, 1991 to 2025 (FBI Hate Crime Statistics)

**Corpus ID:** `us-co-fbi-hate-crime`  
**Status:** mirrored  
**Data date:** Covers 1991 to 2025 · published 2026-08 · copy pulled 2026-12-22

Hate crime incidents reported by Colorado law enforcement each year, by the bias behind them (such as anti-Black, anti-Hispanic, anti-Asian, anti-American Indian, anti-Arab, anti-Jewish), counted from the FBI's incident file.

## Who owns this data

[Federal Bureau of Investigation, Uniform Crime Reporting Program](https://cde.ucr.cjis.gov/), part of U.S. Department of Justice.

## How to cite it

```
Federal Bureau of Investigation. Hate Crime Statistics, Colorado, 1991 to 2025. Uniform Crime Reporting Program. Retrieved 2026-12-22 from https://cde.ucr.cjis.gov/. Accessed via the Corpus Initiative, ID us-co-fbi-hate-crime.
```

## License

[U.S. Public Domain (usa.gov public domain label)](https://catalog.data.gov/dataset/hate-crime-statistics). Redistribution: **allowed**.

Owner's terms, as checked: "data.gov record (publisher: Federal Bureau of Investigation): License http://www.usa.gov/publicdomain/label/1.0/; access level public."

## Coverage

- Layers: civic, social
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state level
- Time: 1991 to 2025 (FBI Hate Crime Statistics, 2025 data (released August 2026, per news coverage Aug 17-18, 2026))

## How old is this data

- Period the data covers: 1991 to 2025
- Published by the owner: 2026-08
- Our copy pulled: 2026-12-22
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_fbi_hate_crime.py`. Every row carries `corpus_source_id`.

- `data/hate_crimes.csv`: One row per year and bias, with the number of incidents reported in the state.

Original: https://cde.ucr.cjis.gov/LATEST/webapp/#/pages/downloads

## Read before using

- Many hate crimes are never reported, and which agencies report changes from year to year. A rise or fall can reflect reporting, not crime, and a low count does not mean a group is safe.
- An incident with more than one bias counts under each of them, so the biases can add up to more than all incidents.
- Describes the bias of offenders against a group, not the size of the group.
- The FBI updates past years as late reports arrive, so earlier years can differ from its first published reports.
- Counted by the Corpus Initiative from the FBI's file. Single incidents are not copied here.

## Verification

Checked 2026-12-22 by Claude (agent): Read the data.gov record (public domain label). Counted the FBI incident file and checked that its 2025 total for the whole country, 10,881 incidents, equals the figure in the FBI's 2025 summary report.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
