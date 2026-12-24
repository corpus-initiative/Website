---
pretty_name: 'Colorado and its counties: all residents together, to compare with each
  community (ACS 5-year, 2020-2024)'
license: other
tags:
- social
- economic
- education
- housing
- health
- civic
- all-residents
language:
- en
corpus_source_id: us-co-census-acs5-all-residents-2024
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado and its counties: all residents together, to compare with each community (ACS 5-year, 2020-2024)

**Corpus ID:** `us-co-census-acs5-all-residents-2024`  
**Status:** mirrored  
**Data date:** Covers 2020 to 2024 · published 2026-01 · copy pulled 2026-12-24

The same topics as our tables by race and Hispanic origin, for everyone together: age and sex, median age, citizenship, commuting, education, poverty, disability, median household income, earnings, veterans, jobs, homes, health insurance and internet. Use it as the whole when you work out a community’s share, or as the average to compare a community with.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/acs), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2026). American Community Survey 5-Year Estimates 2020-2024, Tables B01001, B01002, B05003, B08301, B15002, B17001, B18101, B19013, B20004, B21001, B23025, B25003, B27001, B28005, Colorado and its counties. Retrieved 2026-12-24 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-acs5-all-residents-2024.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: social, economic, education, housing, health, civic
- Communities: all-residents
- Place: Colorado (US-CO), at state, county level
- Time: 2020 to 2024 (ACS 5-year 2020-2024 (released January 2026))

## How old is this data

- Period the data covers: 2020 to 2024
- Published by the owner: 2026-01
- Our copy pulled: 2026-12-24
- Owner updates it: yearly (2021-2025 due January 2027)

## Get the data

We keep a copy here, pulled by `tools/fetch_census.py`. Every row carries `corpus_source_id`.

- `data/census.csv`: One row per place and variable, for the state and each county, with label, estimate, margin of error and corpus_source_id.

Original: https://data.census.gov/

## Variables

| Name | Meaning |
|---|---|
| `B01001` | Age and sex |
| `B01002` | Median age |
| `B05003` | Citizenship and birthplace |
| `B08301` | How people get to work |
| `B15002` | Education, adults 25 and over |
| `B17001` | Poverty status |
| `B18101` | Disability |
| `B19013` | Median household income |
| `B20004` | Median earnings by education |
| `B21001` | Veterans |
| `B23025` | Jobs and unemployment |
| `B25003` | Homeowners and renters |
| `B27001` | Health insurance |
| `B28005` | Computer and internet at home |

## Read before using

- These are survey estimates. Keep the margin of error next to every figure; small groups in small places can have errors larger than the estimate.
- Where the Census Bureau does not publish a figure, the row is blank and the note column says why.
- Everyone is counted here, including each community. A community compared with this average is partly compared with itself.
- The state figures are the Census Bureau’s own, not sums of counties.
- Some tables count households (income, homes) or workers (commuting, earnings), not all residents.

## Verification

Checked 2026-12-24 by Claude (agent): Copied on 2026-12-24 from the matching Utah card (same Census table, same public-domain license and API notice), with the query changed to Colorado (state FIPS 08).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
