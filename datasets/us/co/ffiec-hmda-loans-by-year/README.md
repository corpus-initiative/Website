---
pretty_name: Colorado home purchase loans and denials by race and ethnicity, year
  by year (HMDA, 2018-2025)
license: other
tags:
- economic
- housing
- hispanic-latino
- american-indian-alaska-native
- native-hawaiian-pacific-islander
- black-african-american
- asian
- multiracial
- white-non-hispanic
language:
- en
corpus_source_id: us-co-ffiec-hmda-loans-by-year
license_name: licenseref-us-government-public-domain
license_link: https://catalog-old.data.gov/dataset/hmda-public-data-starting-in-2017
---

# Colorado home purchase loans and denials by race and ethnicity, year by year (HMDA, 2018-2025)

**Corpus ID:** `us-co-ffiec-hmda-loans-by-year`  
**Status:** mirrored  
**Data date:** Covers 2018 to 2025 · published 2026 · copy pulled 2026-12-24

Who applied for a loan to buy a home in Colorado, who got one and who was turned down, for every year since 2018. It counts applications the same way as our 2025 table by county, for the whole state.

## Who owns this data

[Consumer Financial Protection Bureau, on behalf of the FFIEC](https://ffiec.cfpb.gov/data-publication/), part of Federal Financial Institutions Examination Council.

## How to cite it

```
Federal Financial Institutions Examination Council. Home Mortgage Disclosure Act (HMDA) Public Data, Colorado, 2025. Retrieved 2026-12-24 from https://ffiec.cfpb.gov/data-browser/. Accessed via the Corpus Initiative, ID us-co-ffiec-hmda-loans-by-year.
```

## License

[U.S. Government Work, public domain (17 U.S.C. 105)](https://catalog-old.data.gov/dataset/hmda-public-data-starting-in-2017). Redistribution: **allowed**.

Owner's terms, as checked: "data.gov record (publisher: Consumer Financial Protection Bureau): access level public; a work prepared by U.S. government employees as part of their official duties is a U.S. Government Work."

## Coverage

- Layers: economic, housing
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state level
- Time: 2018 to 2025 (Applications decided from 2018, the first year of the owner's current file format, to 2025)

## How old is this data

- Period the data covers: 2018 to 2025
- Published by the owner: 2026
- Our copy pulled: 2026-12-24
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_hmda_years.py`. Every row carries `corpus_source_id`.

- `data/lending_by_year.csv`: One row per year, group and measure (applications decided, loans made, applications denied, denial rate). Totals only, with no individual applications.

Original: https://ffiec.cfpb.gov/data-browser/

## Read before using

- A denial rate does not prove discrimination by itself. These figures do not account for income, debt, credit history or the size of the loan.
- The number of loans rises and falls with interest rates and home prices, so a change between years is not only about who applied.
- Small lenders do not have to report. The cutoff rose from 25 to 100 loans a year in July 2020, and a court returned it to 25 in September 2022. Compare shares rather than counts across those years.
- The totals are added up by the Corpus Initiative. They cover first mortgages to buy a home of 1 to 4 units, manufactured homes included, that the buyer will live in. Refinancing, second homes, investments and withdrawn or incomplete applications are left out.
- Denial rate is applications denied, divided by all applications the lender decided. It is left blank under 30 applications.
- To protect applicants, counts of 1 to 4 are left blank with a note. Some larger figures next to them are blank too, so that a small count cannot be worked out by subtraction.
- More than one race or ethnicity joins couples of different backgrounds with multiracial applicants.
- Hispanic or Latino applicants are counted once, under that group, whatever their race. Many applications do not report race or ethnicity; they are counted as their own group.

## Verification

Checked 2026-12-24 by Claude (agent): Same owner and license as the home loan table by county. Every yearly file adds up to the owner’s own totals, and 2025 is the same as that table.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
