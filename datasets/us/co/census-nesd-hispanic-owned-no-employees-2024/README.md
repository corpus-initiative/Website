---
pretty_name: 'Colorado businesses without employees: Hispanic-owned and other owners,
  by industry (Census NES-D, 2024)'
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
corpus_source_id: us-co-census-nesd-2024
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado businesses without employees: Hispanic-owned and other owners, by industry (Census NES-D, 2024)

**Corpus ID:** `us-co-census-nesd-2024`  
**Status:** mirrored  
**Data date:** Covers 2024 · published 2026 · copy pulled 2026-12-24

How many Colorado businesses without paid employees, mostly people working for themselves, are Hispanic-owned, in which industries, and their sales. Also by owner's race and sex, yearly sales and legal form, for the state, its metro areas and its counties.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/abs/data/nesd.html), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2026). Nonemployer Statistics by Demographics, 2024, Colorado. Retrieved 2026-12-24 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-nesd-2024.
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
- Time: 2024 to 2024 (Nonemployer Statistics by Demographics 2024)

## How old is this data

- Period the data covers: 2024
- Published by the owner: 2026
- Our copy pulled: 2026-12-24
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_business_owners.py`. Every row carries `corpus_source_id`.

- `data/businesses.csv`: One row per place, industry, owner group and measure, The note column says why a figure is missing.

Original: https://data.census.gov/

## Read before using

- A business is Hispanic-owned when Hispanic or Latino owners hold more than half of it. Businesses owned half and half are counted on their own line.
- These are businesses with no paid employees and at least $1,000 in yearly sales ($1 in construction). Many are side work or gig work, so the count is not a count of storefronts.
- The figures come from tax and Census records, not a survey, so they have no margin of error. When a record does not give the owner's origin, the Census Bureau estimates it.
- The Census Bureau rounds the counts and slightly changes sales figures to protect individual businesses.
- The owners' age, birthplace and citizenship are not published by Hispanic origin for single states.
- Race and Hispanic origin are separate questions. A Hispanic owner is also counted under a race, so do not add Hispanic to the race groups.
- A business that works in several industries is counted in each, so industries can add up to more than the total.

## Verification

Checked 2026-12-23 by Claude (agent): Copied on 2026-12-23 from the matching Utah card: same national source, owner and license. The data stays with the owner; use the owner's tool and filter to Colorado.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
