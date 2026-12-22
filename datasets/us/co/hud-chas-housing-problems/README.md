---
pretty_name: Colorado housing cost burden and housing problems by race and ethnicity,
  by county (HUD CHAS, 2019 to 2023)
license: other
tags:
- housing
- economic
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-hud-chas
license_name: licenseref-us-government-public-domain
license_link: https://catalog.data.gov/dataset/acs-5yr-chas-estimate-data-by-county
---

# Colorado housing cost burden and housing problems by race and ethnicity, by county (HUD CHAS, 2019 to 2023)

**Corpus ID:** `us-co-hud-chas`  
**Status:** mirrored  
**Data date:** Covers 2019 to 2023 · published 2026-11-30 · copy pulled 2026-12-22

How many households of each race and ethnicity in Colorado and each of its counties pay more than 30% or more than half of their income for housing, as owners and as renters, and how many have a housing problem: high cost, crowding, or no full kitchen or plumbing. Built by the Census Bureau for HUD from the American Community Survey. The owner's files also cover cities, census tracts and income levels.

## Who owns this data

[U.S. Department of Housing and Urban Development, Office of Policy Development and Research](https://www.huduser.gov/portal/datasets/cp.html), part of U.S. Department of Housing and Urban Development.

## How to cite it

```
U.S. Department of Housing and Urban Development. Comprehensive Housing Affordability Strategy (CHAS) Data, Colorado, 2019-2023. Retrieved 2026-12-22 from https://www.huduser.gov/portal/datasets/cp.html. Accessed via the Corpus Initiative, ID us-co-hud-chas.
```

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://catalog.data.gov/dataset/acs-5yr-chas-estimate-data-by-county). Redistribution: **allowed**.

Owner's terms, as checked: "data.gov record (publisher: HUD Office of Policy Development and Research): access level public; HUD assumes no responsibility for use or misuse."

## Coverage

- Layers: housing, economic
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state, county level
- Time: 2019 to 2023 (2019-2023 ACS 5-year average data, released November 30, 2026)

## How old is this data

- Period the data covers: 2019 to 2023
- Published by the owner: 2026-11-30
- Our copy pulled: 2026-12-22
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_hud_chas.py`. Every row carries `corpus_source_id`.

- `data/housing_costs.csv`: One row per place, group and measure, with the margin of error: households, cost burden (all, owners, renters) and housing problems.

Original: https://www.huduser.gov/portal/datasets/cp.html

## Read before using

- Survey estimates with margins of error, averaged over 2019 to 2023. Groups in small counties can be far off, so shares with a margin of error over 15 points are left blank with a note.
- Cost burden alone can hide need. Crowding and missing kitchens or plumbing count only in the housing problem figures, which matters most for American Indian and Pacific Islander households.
- HUD withholds housing problems for households of other or two or more races.
- Households are counted by the race of one person, the householder. Each race excludes Hispanic householders, who are counted as Hispanic.
- Households whose cost burden could not be computed (no income) are in the totals, not among those paying more than 30%.
- HUD rounds its counts. State figures, shares and combined margins of error are calculated by the Corpus Initiative from the county file.

## Verification

Checked 2026-12-22 by Claude (agent): Read HUD's data dictionary and Tables 1 and 9 of its county file, downloaded by hand from the HUD page. Checked that the groups add up to all households in every county, within rounding, and that both tables give the same state totals.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
