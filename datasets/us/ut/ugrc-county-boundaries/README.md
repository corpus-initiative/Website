---
pretty_name: Utah county boundaries (UGRC State Geographic Information Database)
license: cc-by-4.0
tags:
- geography
- civic
- social
- all-residents
language:
- en
corpus_source_id: us-ut-ugrc-county-boundaries
---

# Utah county boundaries (UGRC State Geographic Information Database)

**Corpus ID:** `us-ut-ugrc-county-boundaries`  
**Status:** mirrored  
**Data date:** Covers 2026 · published 2026-07 · copy pulled 2026-12-17

Official GIS boundaries of Utah's 29 counties, maintained by the Utah Geospatial Resource Center with the Lieutenant Governor's Office. Used to map every other county-level dataset in the corpus.

## Who owns this data

[Utah Geospatial Resource Center (UGRC)](https://gis.utah.gov/products/sgid/boundaries/county), part of State of Utah.

## How to cite it

```
Utah Geospatial Resource Center. Utah County Boundaries (SGID boundaries.county_boundaries). State of Utah, SGID. Retrieved 2026-12-17. Licensed CC BY 4.0. Data modified by the Corpus Initiative (reprojected to WGS84, simplified, converted to GeoJSON and CSV). Accessed via the Corpus Initiative, ID us-ut-ugrc-county-boundaries.
```

Notice the owner requires with any reuse:

> Data source: UGRC SGID (data modified: reprojected to WGS84 and converted to GeoJSON). Licensed CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. UGRC disclaimer: https://gis.utah.gov/documentation/policy/license/#disclaimer

## License

[Creative Commons Attribution 4.0 International](https://gis.utah.gov/documentation/policy/license/). Redistribution: **allowed**.

Owner's terms, as checked: "UGRC licenses our data and services under a Creative Commons Attribution 4.0 International License."

## Coverage

- Layers: geography, civic, social
- Communities: all-residents
- Place: Utah (US-UT), at county level
- Time: 2026 to 2026 (SGID boundaries.county_boundaries, last change July 2026)

## How old is this data

- Period the data covers: 2026
- Published by the owner: 2026-07
- Our copy pulled: 2026-12-17
- Owner updates it: as filed with the Lt. Governor's Office

## Get the data

We keep a copy here, pulled by `tools/fetch_ugrc.py`. Every row carries `corpus_source_id`.

- `data/utah_county_boundaries_simplified.geojson`: 29 county polygons, simplified to about 2 km for web maps, with corpus_source_id on each feature.
- `data/utah_counties.csv`: One row per county: FIPS code, name, UGRC number and 2020 Census population, with corpus_source_id.
- `data/utah_county_boundaries.geojson`: Full-detail polygons. Produced by tools/fetch_ugrc.py; not pulled yet.

Original: https://opendata.gis.utah.gov/datasets/utah-county-boundaries/about

## Read before using

- CC BY 4.0 requires the UGRC disclaimer, unmodified, when we redistribute. Paste its full text into data/UGRC_DISCLAIMER.txt at first mirror.
- Boundaries are for mapping, not legal use.
- The simplified file drops detail finer than about 2 km. Use the full-detail file for analysis.
- population_2020_census is UGRC's POP_LASTCENSUS field, which comes from the 2020 Census (total 3,271,616, matching Utah's official 2020 count).

## Verification

Checked 2026-12-17 by Claude (agent): Pulled 29 counties from the UGRC feature service on 2026-12-17; checked every polygon closes, lies inside Utah, and populations sum to 3,271,616. Read UGRC license page (CC BY 4.0, attribution and disclaimer rules) and the county boundaries product page (feature service URL, July 2026 update).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
