---
pretty_name: Colorado public school enrollment by race and ethnicity, by district
  (NCES Common Core of Data, 2024-25)
license: other
tags:
- education
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-nces-ccd
license_name: licenseref-us-government-public-domain
license_link: https://nces.ed.gov/help
---

# Colorado public school enrollment by race and ethnicity, by district (NCES Common Core of Data, 2024-25)

**Corpus ID:** `us-co-nces-ccd`  
**Status:** mirrored  
**Data date:** Covers 2024 to 2025 · published 2025-12-30 · copy pulled 2026-12-24

How many students of each race and ethnicity attend Colorado public schools, for the state and every school district and charter agency, from the U.S. Department of Education's Common Core of Data. The state figures are also split by grade and by sex. The owner's files go down to each school.

## Who owns this data

[National Center for Education Statistics](https://nces.ed.gov/ccd/), part of U.S. Department of Education, Institute of Education Sciences.

## How to cite it

```
U.S. Department of Education, National Center for Education Statistics. Common Core of Data (CCD), Public Elementary/Secondary School Universe Survey, Colorado, 2024-25. Retrieved 2026-12-24 from https://nces.ed.gov/ccd/. Accessed via the Corpus Initiative, ID us-co-nces-ccd.
```

## License

[U.S. federal government work, public domain (IES statement; 17 U.S.C. 105)](https://nces.ed.gov/help). Redistribution: **allowed**.

Owner's terms, as checked: "All information on the U.S. Department of Education's IES website is in the public domain and may be reproduced, published, linked to, or otherwise used without IES' permission. Credit the U.S. Department of Education, Institute of Education Sciences."

## Coverage

- Layers: education
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state, district level
- Time: 2024 to 2025 (School year 2024-25, counts as of July 30, 2025 (released December 2025). The owner's files go back to 1986.)

## How old is this data

- Period the data covers: 2024 to 2025
- Published by the owner: 2025-12-30
- Our copy pulled: 2026-12-24
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_nces_ccd.py`. Every row carries `corpus_source_id`.

- `data/enrollment.csv`: One row per place and group, with the number of students enrolled. State rows are also split by grade and by sex.

Original: https://nces.ed.gov/ccd/files.asp

## Read before using

- The owner reports girls and boys separately. Each group's total is the sum of the two, added up by the Corpus Initiative.
- Schools run by the federal Bureau of Indian Education are not in the state figures. The owner counts them as a separate system, so the American Indian or Alaska Native figures leave those students out.
- Where the owner withheld a figure, the row is blank and the note column says so. In some states the district figures add up to slightly less than the state figure.
- Race and ethnicity are as reported by schools. Hispanic or Latino students are counted once, under that group, whatever their race.
- Each state decides which prekindergarten students it counts, so compare states with care.
- To protect students, district figures of 1 to 4 are left blank with a note, and figures for single schools are not copied here. The owner's files have both. Some larger figures next to them are blank too, so that a small count cannot be worked out by subtraction.

## Verification

Checked 2026-12-22 by Claude (agent): Read the IES permission statement (public domain, credit requested). Pulled the 2024-25 state and district files and checked that the groups add up to the published total for the state and for every district with nothing withheld.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
