---
pretty_name: Colorado students suspended from school by race and ethnicity, by district
  (Civil Rights Data Collection, 2023-24)
license: other
tags:
- education
- civic
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
- english-learners
language:
- en
corpus_source_id: us-co-ed-crdc
license_name: licenseref-us-government-public-domain
license_link: https://www.ed.gov/laws-and-policy/civil-rights-laws/civil-rights-data-collection-crdc/civil-rights-data/civil-rights-data-collection-crdc-2021-22-school-year
---

# Colorado students suspended from school by race and ethnicity, by district (Civil Rights Data Collection, 2023-24)

**Corpus ID:** `us-co-ed-crdc`  
**Status:** mirrored  
**Data date:** Covers 2023 to 2024 · published 2026-08 · copy pulled 2026-12-24

How many students of each race and ethnicity were suspended out of school in Colorado and each of its school districts, and the share that is of all their students. Collected by the U.S. Department of Education's Office for Civil Rights. The owner's files also cover expulsions, arrests, advanced courses and more, down to each school.

## Who owns this data

[U.S. Department of Education, Office for Civil Rights](https://civilrightsdata.ed.gov/), part of U.S. Department of Education.

## How to cite it

```
U.S. Department of Education, Office for Civil Rights. Civil Rights Data Collection, 2023-24, Colorado. Retrieved 2026-12-24 from https://civilrightsdata.ed.gov/data. Accessed via the Corpus Initiative, ID us-co-ed-crdc.
```

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://www.ed.gov/laws-and-policy/civil-rights-laws/civil-rights-data-collection-crdc/civil-rights-data/civil-rights-data-collection-crdc-2021-22-school-year). Redistribution: **allowed**.

Owner's terms, as checked: "The 2021-22 public-use data file, User's Manual and Data Notes are published for download at civilrightsdata.ed.gov/data; only the separate restricted-use file needs an NCES license."

## Coverage

- Layers: education, civic
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic, english-learners
- Place: Colorado (US-CO), at state, district level
- Time: 2023 to 2024 (CRDC 2023-24 school year, posted without announcement around late August 2026 (Education Week, Sept 2, 2026))

## How old is this data

- Period the data covers: 2023 to 2024
- Published by the owner: 2026-08
- Our copy pulled: 2026-12-24
- Owner updates it: every two years

## Get the data

We keep a copy here, pulled by `tools/fetch_crdc_suspensions.py`. Every row carries `corpus_source_id`.

- `data/suspensions.csv`: One row per place, group and measure: students, students suspended out of school, and the suspension rate.

Original: https://civilrightsdata.ed.gov/data

## Read before using

- A higher suspension rate does not prove unfair treatment by itself. These figures do not say why students were suspended.
- Counts students with at least one out-of-school suspension, with or without a disability. Schools are added up by the Corpus Initiative.
- The owner makes small random changes to student counts to protect privacy (described in its 2021-22 manual), so figures can be off by a few students.
- Students reported as nonbinary are not in these figures. The owner withheld those counts for 2023-24.
- To protect students, counts of 1 to 4 are left blank with a note, there is no rate under 30 students, and figures for single schools are not copied here. Some larger figures next to them are blank too, so that a small count cannot be worked out by subtraction.
- Use only the public-use file. The restricted-use file needs an NCES license and will never be in the corpus.

## Verification

Checked 2026-12-22 by Claude (agent): Pulled the 2023-24 public-use file and added schools up to districts and states. The same count for the whole country gives 2.53 million suspended students, 5% of all, matching the 2.5 million and 5% reported by NPR and K-12 Dive. No published state total was found to compare with.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
