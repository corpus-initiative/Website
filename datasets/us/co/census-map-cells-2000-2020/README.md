---
pretty_name: 'Colorado small areas: census counts by race and Hispanic origin in equal
  10-square-mile cells (2000, 2010 and 2020)'
license: other
tags:
- social
- geography
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-census-map-cells-2000-2020
license_name: licenseref-us-government-public-domain
license_link: https://census.gov/data/developers/terms-of-service.html
---

# Colorado small areas: census counts by race and Hispanic origin in equal 10-square-mile cells (2000, 2010 and 2020)

**Corpus ID:** `us-co-census-map-cells-2000-2020`  
**Status:** mirrored  
**Data date:** Covers 2000 to 2020 · published not recorded · copy pulled 2026-12-24

The census count of every block in Colorado for 2000, 2010 and 2020, added up into equal six-sided cells of 10 square miles, with the center point of each. It shows where people live and how that changed, including on reservation land, where census tracts are very large.

## Who owns this data

[U.S. Census Bureau](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html), part of U.S. Department of Commerce.

## How to cite it

```
U.S. Census Bureau. (2001, 2011, 2021). Census Redistricting Data (P.L. 94-171) for 2000, 2010 and 2020, Colorado census blocks. Retrieved 2026-12-24 from https://www2.census.gov/. Added up into 10-square-mile cells by the Corpus Initiative. Accessed via the Corpus Initiative, ID us-co-census-map-cells-2000-2020.
```

## License

[U.S. federal government work, public domain (17 U.S.C. 105)](https://census.gov/data/developers/terms-of-service.html). Redistribution: **allowed**.

## Coverage

- Layers: social, geography
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at map-cell level
- Time: 2000 to 2020 (Redistricting data of the 2000, 2010 and 2020 Census)

## How old is this data

- Period the data covers: 2000 to 2020
- Published by the owner: not recorded
- Our copy pulled: 2026-12-24
- Owner updates it: every 10 years

## Get the data

We keep a copy here, pulled by `tools/fetch_map_cells.py`. Every row carries `corpus_source_id`.

- `data/map_cells.csv`: One row per cell and census year: center point, area, all people and people in each group. Cells where nobody lived are included with zeros.

Original: https://www2.census.gov/programs-surveys/decennial/2020/data/01-Redistricting_File--PL_94-171/

## Read before using

- The Census Bureau changes some block counts slightly on purpose to protect people’s privacy, most of all in 2020, so a single cell with few people is not exact. Read these cells as a map, and use the tract or county table for a precise figure.
- In 2020 the Census Bureau changed how it asks about and records race, and the number of people of two or more races or some other race jumped partly for that reason. Be careful when comparing those groups, and single races, with 2000 and 2010.
- Every block is placed at its center point, so all the people of a large rural block fall in one cell.
- Cells on the edge of the state are not cut to the state line, so part of their area is outside it.
- We publish cells instead of every block because single blocks are the least reliable counts. The original block files are at the source link.
- The 2030 Census may drop race and ethnicity from the short form (proposal, September 2026). This snapshot may become the last full count by race at small-area level.

## Verification

Checked 2026-12-24 by Claude (agent): Added up from the Census Bureau’s block files. In each year the blocks add up to the published state total for every group, and the 2020 cells add up to our 2020 Census tract table.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
