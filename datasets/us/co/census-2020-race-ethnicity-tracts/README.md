---
pretty_name: 'Colorado counties and census tracts: Hispanic or Latino origin by race
  (2020 Census, full count)'
license: other
tags:
- social
- civic
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-census-2020-pl-p2
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado counties and census tracts: Hispanic or Latino origin by race (2020 Census, full count)

**Corpus ID:** `us-co-census-2020-pl-p2`  
**Status:** mirrored  
**Data date:** Covers 2020 · published 2021-08 · copy pulled 2026-12-19

Full count of every Colorado resident in 2020 by race and Hispanic or Latino origin, from the 2020 Census redistricting file (P.L. 94-171, table P2). A full count, not a survey, so it has no margin of error and is the best base for small groups and small areas.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2021). Hispanic or Latino, and Not Hispanic or Latino by Race (Table P2), 2020 Census Redistricting Data (P.L. 94-171), Colorado census tracts. Retrieved 2026-12-19 via the Census Bureau Data API. Accessed via the Corpus Initiative, ID us-co-census-2020-pl-p2.
```

Notice the owner requires with any reuse:

> This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau.

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

Owner's terms, as checked: "Services using the API should display: This product uses the Census Bureau Data API but is not endorsed or certified by the Census Bureau."

## Coverage

- Layers: social, civic
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at county, census-tract level
- Time: 2020 to 2020 (2020 Census, redistricting data (released 2021))

## How old is this data

- Period the data covers: 2020
- Published by the owner: 2021-08
- Our copy pulled: 2026-12-19
- Owner updates it: every 10 years

## Get the data

We keep a copy here, pulled by `tools/fetch_census.py`. Every row carries `corpus_source_id`.

- `data/census.csv`: One row per tract and variable, with label, count and corpus_source_id. County totals are sums of tracts.
- `data/totals.csv`: State totals (and county totals for tract files), added up by the Corpus Initiative from census.csv. Margins of error for sums are approximate.

Original: https://data.census.gov/

## Read before using

- 2020 counts include deliberate noise added by the Census Bureau to protect privacy (differential privacy). Very small counts in a single tract are less reliable.
- The 2030 Census may drop race and ethnicity from the short form (proposal, September 2026). This snapshot may become the last full count by race at tract level.

## Verification

Checked 2026-12-19 by Claude (agent): Copied on 2026-12-19 from the matching Utah card (same Census table, same public-domain license and API notice), with the query changed to Colorado (state FIPS 08).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
