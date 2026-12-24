---
pretty_name: Colorado business industries by race and Hispanic origin of the owner,
  year by year (Census ABS and NES-D, 2017-2024)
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
corpus_source_id: us-co-census-business-industries-by-year
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado business industries by race and Hispanic origin of the owner, year by year (Census ABS and NES-D, 2017-2024)

**Corpus ID:** `us-co-census-business-industries-by-year`  
**Status:** mirrored  
**Data date:** Covers 2017 to 2024 · published 2026 · copy pulled 2026-12-24

Which industries Colorado businesses are in, for each community of owners, for every year the Census Bureau has published. For the state, its counties and its cities. Businesses with employees from 2017, businesses without employees from 2018.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/abs.html), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. Annual Business Survey, 2017 to 2024, and Nonemployer Statistics by Demographics, 2018 to 2024, Colorado. Retrieved 2026-12-24 from the Census Bureau bulk files. Accessed via the Corpus Initiative, ID us-co-census-business-industries-by-year.
```

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

## Coverage

- Layers: economic
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian
- Place: Colorado (US-CO), at state, county, place level
- Time: 2017 to 2024 (Annual Business Survey 2017 to 2024 and Nonemployer Statistics by Demographics 2018 to 2024 (years the data covers))

## How old is this data

- Period the data covers: 2017 to 2024
- Published by the owner: 2026
- Our copy pulled: 2026-12-24
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_business_industries.py`. Every row carries `corpus_source_id`.

- `data/industries_by_year.csv`: One row per year, kind of business (with or without employees), place, industry and owner group, with the margin of error (90% confidence) for surveyed figures. State rows also have sales. The note column says why a figure is missing.

Original: https://www2.census.gov/programs-surveys/abs/data/

## Read before using

- A business belongs to a group when people of that group own more than half of it. Businesses owned half and half by Hispanic and other owners are on their own line.
- Race and Hispanic origin are separate questions. A Hispanic owner is also counted under a race, so do not add Hispanic to the race groups.
- Minority is the Census Bureau's own total and counts each business once. State rows also have each race without its Hispanic owners. Those lines plus Hispanic or Latino add up to about the Minority total.
- Businesses with employees come from a survey, so check the margin of error before calling a difference between years a change. Businesses without employees come from records.
- Sales are as published, in thousands of dollars of each year. Adjust them for inflation before comparing.
- A person who earns money from an app, such as driving or delivering, can count as a business without employees. The number of businesses is not the number of full-time jobs.
- City figures use the Census Bureau's economic places. The part of a county outside its listed cities is on its own line, Balance of the county.
- Businesses without employees are rounded by the Census Bureau, so industries do not add up exactly to the total. American Indian and Alaska Native counts jump between 2018 and 2019, so start comparisons in 2019.
- The Census Bureau withholds figures that are not reliable enough, so some groups have gaps in some years.
- Farms, religious and civic organizations and government are not covered.

## Verification

Checked 2026-12-24 by Claude (agent): Read from the Census Bureau bulk files on 2026-12-24.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
