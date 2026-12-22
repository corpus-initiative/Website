---
pretty_name: Colorado farms and farmers by race and ethnicity, by county (2022 Census
  of Agriculture)
license: other
tags:
- economic
- cultural
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-usda-agcensus-2022-race
license_name: licenseref-us-government-public-domain
license_link: https://usda.gov/policies-and-links
---

# Colorado farms and farmers by race and ethnicity, by county (2022 Census of Agriculture)

**Corpus ID:** `us-co-usda-agcensus-2022-race`  
**Status:** mirrored  
**Data date:** Covers 2022 · published 2024-02 · copy pulled 2026-12-22

How many farms in Colorado and each of its counties are run by producers of each race and ethnicity, with their land, sales and income, from USDA's 2022 Census of Agriculture race, ethnicity and gender profiles.

## Who owns this data

[USDA National Agricultural Statistics Service](https://www.nass.usda.gov/AgCensus/), part of U.S. Department of Agriculture.

## How to cite it

```
U.S. Department of Agriculture, National Agricultural Statistics Service. 2022 Census of Agriculture, Race, Ethnicity and Gender Profiles: Colorado. Retrieved 2026-12-22 from https://www.nass.usda.gov/Publications/AgCensus/2022/. Accessed via the Corpus Initiative, ID us-co-usda-agcensus-2022-race.
```

## License

[USDA public domain information](https://usda.gov/policies-and-links). Redistribution: **allowed**.

Owner's terms, as checked: "Most information presented on the USDA Web site is considered public domain information. Public domain information may be freely distributed or copied, but use of appropriate byline/photo/image credits is requested. Cite as U.S. Department of Agriculture."

## Coverage

- Layers: economic, cultural
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state, county level
- Time: 2022 to 2022 (2022 Census of Agriculture (published February 2024))

## How old is this data

- Period the data covers: 2022
- Published by the owner: 2024-02
- Our copy pulled: 2026-12-22
- Owner updates it: every five years (2027 next)

## Get the data

We keep a copy here, pulled by `tools/fetch_usda_farmers.py`. Every row carries `corpus_source_id`.

- `data/farmers.csv`: One row per place, group and measure: farms, producers, land, products sold and net cash income.

Original: https://www.nass.usda.gov/publications/agcensus/2022/online-resources/race-ethnicity-and-gender-profiles/colorado

## Read before using

- Do not use USDA logos. Data is public domain; logos are not.
- A farm with producers of more than one group counts in each of them, and race is alone or in combination with other races. Do not add the groups together.
- In many counties USDA publishes no figures for a group, usually because there are too few farms. Those rows are blank with a note.
- Money and land figures cover the whole farm, not only the share of the producers in that group.
- Read from the PDF profiles by the Corpus Initiative.

## Verification

Checked 2026-12-22 by Claude (agent): Read the USDA public domain statement. Read the figures from the state and county PDF profiles and checked that county farms add up to the state total (in Colorado, to less, because six counties have no figures).

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
