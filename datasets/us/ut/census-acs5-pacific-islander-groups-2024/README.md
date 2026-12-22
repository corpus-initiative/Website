---
pretty_name: 'Utah counties: Pacific Islander communities by group (Tongan, Samoan,
  Native Hawaiian and more) (ACS 5-year, 2020-2024)'
license: other
tags:
- social
- cultural
- native-hawaiian-pacific-islander
language:
- en
corpus_source_id: us-ut-census-acs5-b02016-b02019-2024
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Utah counties: Pacific Islander communities by group (Tongan, Samoan, Native Hawaiian and more) (ACS 5-year, 2020-2024)

**Corpus ID:** `us-ut-census-acs5-b02016-b02019-2024`  
**Status:** mirrored  
**Data date:** Covers 2020 to 2024 · published 2026-01 · copy pulled 2026-12-19

Native Hawaiian and Other Pacific Islander population of each Utah county by specific group, such as Tongan, Samoan, Native Hawaiian, Chamorro, Fijian and Marshallese. B02016 counts people who are Pacific Islander alone; B02019 also counts people who are Pacific Islander in combination with another race. Utah has one of the largest Tongan and Samoan communities in the United States.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/acs), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2026). Native Hawaiian and Other Pacific Islander Alone, and Alone or in Any Combination, by Selected Groups (Tables B02016, B02019), American Community Survey 5-Year Estimates 2020-2024, Utah counties. Retrieved 2026-12-19 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-ut-census-acs5-b02016-b02019-2024.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: social, cultural
- Communities: native-hawaiian-pacific-islander
- Place: Utah (US-UT), at county level
- Time: 2020 to 2024 (ACS 5-year 2020-2024 (released January 2026))

## How old is this data

- Period the data covers: 2020 to 2024
- Published by the owner: 2026-01
- Our copy pulled: 2026-12-19
- Owner updates it: yearly (2021-2025 due January 2027)

## Get the data

We keep a copy here, pulled by `tools/fetch_census.py`. Every row carries `corpus_source_id`.

- `data/census.csv`: One row per county and variable, with label, estimate, margin of error and corpus_source_id.
- `data/totals.csv`: State totals (and county totals for tract files), added up by the Corpus Initiative from census.csv. Margins of error for sums are approximate.

Original: https://data.census.gov/

## Read before using

- ACS figures are survey estimates. Keep the margin of error next to every estimate; small groups in small counties can have errors larger than the estimate.
- The Census Bureau withholds detailed-group counts in some counties where the group is too small to publish reliably; those cells come back empty.

## Verification

Checked 2026-12-17 by Claude (agent): License: Census Bureau API terms (federal public domain, API notice required), same as the other ACS cards. Data pulled by the fetch-census workflow on 2026-12-18; table IDs confirmed by a successful pull.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
