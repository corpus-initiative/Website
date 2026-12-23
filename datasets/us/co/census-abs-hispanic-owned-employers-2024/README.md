---
pretty_name: 'Colorado businesses with employees: Hispanic-owned and other owners,
  by industry (Census ABS, 2024)'
license: other
tags:
- economic
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
language:
- en
corpus_source_id: us-co-census-abs-2024
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado businesses with employees: Hispanic-owned and other owners, by industry (Census ABS, 2024)

**Corpus ID:** `us-co-census-abs-2024`  
**Status:** mirrored  
**Data date:** Covers 2024 · published 2026 · copy pulled 2026-12-23

How many Colorado businesses with paid employees are Hispanic-owned, in which industries, and their sales, employees and payroll. Also by owner's race and sex, size and years in business, for the state, its metro areas and its counties.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/abs.html), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2026). Annual Business Survey: Company Summary, 2024, Colorado. Retrieved 2026-12-23 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-abs-2024.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: economic
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian
- Place: Colorado (US-CO), at state, metro, county level
- Time: 2024 to 2024 (2025 Annual Business Survey, which covers 2024)

## How old is this data

- Period the data covers: 2024
- Published by the owner: 2026
- Our copy pulled: 2026-12-23
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_business_owners.py`. Every row carries `corpus_source_id`.

- `data/businesses.csv`: One row per place, industry, owner group and measure, with the margin of error (90% confidence). The note column says why a figure is missing.

Original: https://data.census.gov/

## Read before using

- A business is Hispanic-owned when Hispanic or Latino owners hold more than half of it. Businesses owned half and half are counted on their own line.
- These are survey estimates. Keep the margin of error next to every figure. The Census Bureau withholds figures that are not reliable enough, which is common for small groups, small counties and detailed industries.
- Businesses without employees are not here. They are a separate dataset, and most Hispanic-owned businesses are of that kind.
- Race and Hispanic origin are separate questions. A Hispanic owner is also counted under a race, so do not add Hispanic to the race groups.
- A business that works in several industries is counted in each, so industries can add up to more than the total.
- A business counted with no employees had a payroll during the year, but nobody on it in mid-March, when employees are counted.
- Farms, religious and civic organizations and government are not covered.

## Verification

Checked 2026-12-23 by Claude (agent): Copied on 2026-12-23 from the matching Utah card: same national source, owner and license. The data stays with the owner; use the owner's tool and filter to Colorado.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
