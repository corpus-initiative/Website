---
pretty_name: 'Colorado and its counties over ten years: income, homes, education,
  poverty, insurance and age by race and Hispanic origin (ACS 5-year, 2010-2014 to
  2020-2024)'
license: other
tags:
- social
- economic
- education
- housing
- health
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
corpus_source_id: us-co-census-acs5-over-time
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado and its counties over ten years: income, homes, education, poverty, insurance and age by race and Hispanic origin (ACS 5-year, 2010-2014 to 2020-2024)

**Corpus ID:** `us-co-census-acs5-over-time`  
**Status:** mirrored  
**Data date:** Covers 2010 to 2024 · published 2026-01 · copy pulled 2026-12-24

The same Census survey figures for three periods that do not overlap: 2010 to 2014, 2015 to 2019 and 2020 to 2024. For each race and Hispanic origin and for all residents, so that change over time can be measured for a community and not only for the average.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/acs), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2015, 2020, 2026). American Community Survey 5-Year Estimates 2010-2014, 2015-2019 and 2020-2024, tables by race and Hispanic origin, Colorado and its counties. Retrieved 2026-12-24 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-acs5-over-time.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: social, economic, education, housing, health
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic, all-residents
- Place: Colorado (US-CO), at state, county level
- Time: 2010 to 2024 (ACS 5-year 2010-2014, 2015-2019 and 2020-2024)

## How old is this data

- Period the data covers: 2010 to 2024
- Published by the owner: 2026-01
- Our copy pulled: 2026-12-24
- Owner updates it: yearly (2021-2025 due January 2027)

## Get the data

We keep a copy here, pulled by `tools/fetch_census.py`. Every row carries `corpus_source_id`.

- `data/census.csv`: One row per period, place and variable, for the state and each county, with label, estimate, margin of error and corpus_source_id.

Original: https://data.census.gov/

## Variables

| Name | Meaning |
|---|---|
| `B03002` | Hispanic or Latino origin by race |
| `B19013` | Median household income. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B25003` | Homeowners and renters. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B01002` | Median age. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B01001` | Age and sex. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B15002` | Education, adults 25 and over |
| `B17001` | Poverty status. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `B20004` | Median earnings by education |
| `C15002` | Education, adults 25 and over. A letter after the code is the race or Hispanic origin counted; the group column spells it out |
| `C27001` | Health insurance. A letter after the code is the race or Hispanic origin counted; the group column spells it out |

## Read before using

- A difference between two periods is a real change only when it is larger than the margins of error of both. Many differences for small groups are not.
- Dollar figures are as published: each period is in the dollars of its last year (2014, 2019 or 2024). Adjust them for inflation before comparing.
- In 2020 the Census Bureau changed how it asks about and records race. Far more people are now counted as two or more races or some other race, and fewer as one race alone. Part of any change for those groups comes from the question, not from people. Hispanic or Latino figures are less affected.
- The insurance tables (C27001) split ages at 18 and 65 in 2010 to 2014, and at 19 and 65 later. The label column shows the ages for each period.
- For poverty (B17001) only the total and the number below the poverty level are kept.
- These are survey estimates. Keep the margin of error next to every figure; small groups in small places can have errors larger than the estimate.
- Where the Census Bureau does not publish a figure, the row is blank and the note column says why.

## Verification

Checked 2026-12-24 by Claude (agent): Copied on 2026-12-24 from the matching Utah card (same Census table, same public-domain license and API notice), with the query changed to Colorado (state FIPS 08).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
