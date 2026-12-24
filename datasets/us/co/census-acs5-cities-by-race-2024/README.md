---
pretty_name: 'Colorado cities and towns: residents, income, homes and education by
  race and Hispanic origin (ACS 5-year, 2020-2024)'
license: other
tags:
- social
- economic
- education
- housing
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
- all-residents
language:
- en
corpus_source_id: us-co-census-acs5-cities-by-race-2024
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado cities and towns: residents, income, homes and education by race and Hispanic origin (ACS 5-year, 2020-2024)

**Corpus ID:** `us-co-census-acs5-cities-by-race-2024`  
**Status:** mirrored  
**Data date:** Covers 2020 to 2024 · published 2026-01 · copy pulled 2026-12-24

Who lives in each Colorado city and town, and their median household income, homeownership and education, by race and Hispanic origin and for all residents.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/acs), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2026). American Community Survey 5-Year Estimates 2020-2024, Tables B03002, B15002, B19013, B25003 and C15002 by race and Hispanic origin, Colorado places. Retrieved 2026-12-24 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-acs5-cities-by-race-2024.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: social, economic, education, housing
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic, all-residents
- Place: Colorado (US-CO), at city level
- Time: 2020 to 2024 (ACS 5-year 2020-2024 (released January 2026))

## How old is this data

- Period the data covers: 2020 to 2024
- Published by the owner: 2026-01
- Our copy pulled: 2026-12-24
- Owner updates it: yearly (2021-2025 due January 2027)

## Get the data

We keep a copy here, pulled by `tools/fetch_census.py`. Every row carries `corpus_source_id`.

- `data/census.csv`: One row per city or town and variable, with label, estimate, margin of error and corpus_source_id.

Original: https://data.census.gov/

## Variables

| Name | Meaning |
|---|---|
| `B03002` | Hispanic or Latino origin by race |
| `B19013` | Median household income. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B25003` | Homeowners and renters. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B15002` | Education, adults 25 and over |
| `C15002` | Education, adults 25 and over. A letter after the code is the race or Hispanic origin counted; the group column spells it out |

## Read before using

- These are survey estimates. Keep the margin of error next to every figure; small groups in small places can have errors larger than the estimate. In small towns most figures for a single group are too uncertain to use.
- Where the Census Bureau does not publish a figure, the row is blank and the note column says why.
- The cities do not add up to the state, because many people live outside any city or town.

## Verification

Checked 2026-12-24 by Claude (agent): Copied on 2026-12-24 from the matching Utah card (same Census table, same public-domain license and API notice), with the query changed to Colorado (state FIPS 08).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
