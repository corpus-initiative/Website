---
pretty_name: Colorado business owners by race and Hispanic origin, year by year (Census
  ABS and NES-D, 2017-2024)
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
corpus_source_id: us-co-census-business-owners-by-year
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado business owners by race and Hispanic origin, year by year (Census ABS and NES-D, 2017-2024)

**Corpus ID:** `us-co-census-business-owners-by-year`  
**Status:** mirrored  
**Data date:** Covers 2017 to 2024 · published 2026 · copy pulled 2026-12-24

How many Colorado businesses each community owns, and their sales, employees and payroll, for every year the Census Bureau has published. Businesses with employees from 2017, businesses without employees from 2018.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/abs.html), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. Annual Business Survey, 2017 to 2024, and Nonemployer Statistics by Demographics, 2018 to 2024, Colorado. Retrieved 2026-12-24 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-business-owners-by-year.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: economic
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian
- Place: Colorado (US-CO), at state level
- Time: 2017 to 2024 (Annual Business Survey 2017 to 2024 and Nonemployer Statistics by Demographics 2018 to 2024 (years the data covers))

## How old is this data

- Period the data covers: 2017 to 2024
- Published by the owner: 2026
- Our copy pulled: 2026-12-24
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_business_history.py`. Every row carries `corpus_source_id`.

- `data/businesses_by_year.csv`: One row per year, kind of business (with or without employees), owner group and measure, with the margin of error (90% confidence) for surveyed figures. The note column says why a figure is missing.

Original: https://data.census.gov/

## Read before using

- A business belongs to a group when people of that group own more than half of it. Businesses owned half and half by Hispanic and other owners are on their own line.
- Race and Hispanic origin are separate questions. A Hispanic owner is also counted under a race, so do not add Hispanic to the race groups.
- Businesses with employees come from a survey, so check the margin of error before calling a difference between years a change. Businesses without employees come from records.
- Sales and payroll are as published, in thousands of dollars of each year. Adjust them for inflation before comparing.
- The Census Bureau withholds figures that are not reliable enough, so some groups have gaps in some years.
- Farms, religious and civic organizations and government are not covered.

## Verification

Checked 2026-12-24 by Claude (agent): Copied on 2026-12-24 from the matching Utah card: same national source, owner and license. The data stays with the owner; use the owner's tool and filter to Colorado.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
