---
pretty_name: Colorado home purchase loans and denials by race and ethnicity, applicant
  income and type of home (HMDA, 2025)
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
corpus_source_id: us-co-ffiec-hmda-loans-by-income-2025
license_name: licenseref-us-government-public-domain
license_link: https://catalog-old.data.gov/dataset/hmda-public-data-starting-in-2017
---

# Colorado home purchase loans and denials by race and ethnicity, applicant income and type of home (HMDA, 2025)

**Corpus ID:** `us-co-ffiec-hmda-loans-by-income-2025`  
**Status:** mirrored  
**Data date:** Covers 2025 · published 2026 · copy pulled 2026-12-24

The same home loan applications as our table by county, split two more ways for the whole state: applicants with income under $100,000 or $100,000 and more, and homes built on site or manufactured. It lets a reader compare applicants with similar incomes buying the same type of home.

## Who owns this data

[Consumer Financial Protection Bureau, on behalf of the FFIEC](https://ffiec.cfpb.gov/data-publication/), part of Federal Financial Institutions Examination Council.

## How to cite it

```
Federal Financial Institutions Examination Council. Home Mortgage Disclosure Act (HMDA) Public Data, Colorado, 2025. Retrieved 2026-12-24 from https://ffiec.cfpb.gov/data-browser/. Accessed via the Corpus Initiative, ID us-co-ffiec-hmda-loans-by-income-2025.
```

## License

[U.S. Government Work, public domain (17 U.S.C. 105)](https://catalog-old.data.gov/dataset/hmda-public-data-starting-in-2017). Redistribution: **allowed**.

Owner's terms, as checked: "data.gov record (publisher: Consumer Financial Protection Bureau): access level public; a work prepared by U.S. government employees as part of their official duties is a U.S. Government Work."

## Coverage

- Layers: economic, housing
- Communities: hispanic-latino, american-indian-alaska-native, native-hawaiian-pacific-islander, black-african-american, asian, multiracial, white-non-hispanic
- Place: Colorado (US-CO), at state level
- Time: 2025 to 2025 (Applications decided in 2025 (released 2026). The owner's data in this format goes back to 2018.)

## How old is this data

- Period the data covers: 2025
- Published by the owner: 2026
- Our copy pulled: 2026-12-24
- Owner updates it: yearly

## Get the data

We keep a copy here, pulled by `tools/fetch_hmda_income.py`. Every row carries `corpus_source_id`.

- `data/lending_by_income.csv`: One row per group, type of home, income and measure (applications decided, loans made, applications denied, denial rate). Totals only, with no individual applications.

Original: https://ffiec.cfpb.gov/data-browser/

## Read before using

- Comparing similar incomes and homes still does not prove discrimination by itself. These figures do not account for debt, credit history, savings or the size of the loan.
- Income is the total on the application, for everyone applying together, before taxes. About 1 in 100 applications has no income recorded; they are counted with the lower incomes.
- The totals are added up by the Corpus Initiative. They cover first mortgages to buy a home of 1 to 4 units, manufactured homes included, that the buyer will live in. Refinancing, second homes, investments and withdrawn or incomplete applications are left out.
- Denial rate is applications denied, divided by all applications the lender decided. It is left blank under 30 applications.
- To protect applicants, counts of 1 to 4 are left blank with a note. Some larger figures next to them are blank too, so that a small count cannot be worked out by subtraction.
- More than one race or ethnicity joins couples of different backgrounds with multiracial applicants.
- Hispanic or Latino applicants are counted once, under that group, whatever their race. Many applications do not report race or ethnicity; they are counted as their own group.
- In a state where a community has few applications, only its total is given, because a split would give small counts away.

## Verification

Checked 2026-12-24 by Claude (agent): Copied on 2026-12-24 from the matching Utah card: same national source, owner and license. The data stays with the owner; use the owner's tool and filter to Colorado.

Machine-readable versions: `source.yaml` (master), `dataset.jsonld` (schema.org / Croissant), `datapackage.json` (Frictionless).
