---
pretty_name: 'Colorado counties: Hispanic or Latino origin by race (ACS 5-year, 2020-2024)'
license: other
tags:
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
corpus_source_id: us-co-census-acs5-b03002-2024
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado counties: Hispanic or Latino origin by race (ACS 5-year, 2020-2024)

**Corpus ID:** `us-co-census-acs5-b03002-2024`  
**Status:** mirrored  
**Data date:** Covers 2020 to 2024 · published 2026-01 · copy pulled 2026-12-19

Population of each Colorado county by race and Hispanic or Latino origin, from the U.S. Census Bureau's American Community Survey 5-year estimates, table B03002. The base layer for counting Colorado's Latino, Native American, Pacific Islander, Black and Asian communities at county level.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/acs), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2026). Hispanic or Latino Origin by Race (Table B03002), American Community Survey 5-Year Estimates 2020-2024, Colorado counties. Retrieved 2026-12-19 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-acs5-b03002-2024.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: social
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state, county level
- Time: 2020 to 2024 (ACS 5-year 2020-2024 (released January 2026))

## How old is this data

- Period the data covers: 2020 to 2024
- Published by the owner: 2026-01
- Our copy pulled: 2026-12-19
- Owner updates it: yearly (next vintage, 2021-2025, scheduled January 2027)

## Get the data

We keep a copy here, pulled by `tools/fetch_census.py`. Every row carries `corpus_source_id`.

- `data/census.csv`: One row per county and variable, with label, estimate, margin of error and corpus_source_id.
- `data/totals.csv`: State totals (and county totals for tract files), added up by the Corpus Initiative from census.csv. Margins of error for sums are approximate.

Original: https://data.census.gov/table/ACSDT5Y2024.B03002?g=040XX00US08$0500000

## Variables

| Name | Meaning |
|---|---|
| `B03002_001E` | Total population |
| `B03002_003E` | Not Hispanic or Latino: White alone |
| `B03002_004E` | Not Hispanic or Latino: Black or African American alone |
| `B03002_005E` | Not Hispanic or Latino: American Indian and Alaska Native alone |
| `B03002_006E` | Not Hispanic or Latino: Asian alone |
| `B03002_007E` | Not Hispanic or Latino: Native Hawaiian and Other Pacific Islander alone |
| `B03002_009E` | Not Hispanic or Latino: Two or more races |
| `B03002_012E` | Hispanic or Latino (any race) |

## Read before using

- ACS figures are survey estimates. Always keep the margin of error (the M columns) next to the estimate, especially for small groups and small counties.
- Proposed 2030 Census changes could reduce detail for small groups. Watch this before relying on future vintages.

## Verification

Checked 2026-12-19 by Claude (agent): Copied on 2026-12-19 from the matching Utah card (same Census table, same public-domain license and API notice), with the query changed to Colorado (state FIPS 08).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
