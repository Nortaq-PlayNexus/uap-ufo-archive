# Duplicate preflight: official AARO, NASA, and DVIDS media batch

Date: 2026-12-15

The seven candidate byte streams were checked before ingestion against the live repository at commit `0f59ad233c7b5fc9d3ebfd3d81e2dae1dc533263`. Candidate Git blob SHA-1 values were compared with all 5,402 tree blob IDs; none matched. Candidate SHA-256 values were submitted to the repository Git LFS batch endpoint; all seven returned `404 Object does not exist on the server`, so none matched an existing LFS object. Path-name checks also found no candidate destination already present.

This is an exact-content duplicate check, not a claim that differently encoded or resized media are semantically unrelated. The two images are intentionally recorded as DVIDS web renditions, and their source-page relationships remain explicit.

## Candidate hashes

- `DOD-AARO-HRR-V1-2024` — `901e4a2ea20530aebca11b037f4868092b623522d8c0b42cfd7ac4f589d0828a` — 726364 bytes — `01_PRIMARY_SOURCE_DOCUMENTS/DOD/AARO/AARO_Historical_Record_Report_Vol_1_2024.pdf`
- `DOD-AARO-FY25-2026` — `522ad1cdc3e11459038548f603e82e2792921a3d0d4b92620b1dba128c3a09de` — 1033150 bytes — `01_PRIMARY_SOURCE_DOCUMENTS/DOD/AARO/AARO_FY2025_Consolidated_Annual_Report_on_UAP.pdf`
- `NASA-UAP-IST-2023` — `52487de0c36317b728c6d4aece9fb82040e4fae2b19bda8d9b9d69c06d5a123c` — 9637265 bytes — `01_PRIMARY_SOURCE_DOCUMENTS/NASA/NASA_UAP_Independent_Study_Team_Final_Report_2023.pdf`
- `DVIDS-DOW-UAP-PR168` — `ebee37b8182c997ecdcd315f65c59d4cd73fee258e319c0c3d68f7b905f75bb4` — 17124373 bytes — `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/DOW-UAP-PR168_DOD_112158011.mp4`
- `DVIDS-DOW-UAP-PR169` — `2ffac708ec3c1263cf8fdd65f600fd9db8dbb7d5b5ab7010eddd83c1ad095bc0` — 3325618 bytes — `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/DOW-UAP-PR169_DOD_112158018.mp4`
- `DVIDS-IMAGE-7201347` — `e0c9aca3db0952a6647e9c871398c5e9c482a71e3900ba366a083079314f7c30` — 319639 bytes — `08_MEDIA_AND_SENSOR_DATA/IMAGES/US_NAVY_UAP/DVIDS_7201347_UAP_recent_east_coast_2000w.jpg`
- `DVIDS-IMAGE-7201780` — `e18e19092a1a1d709237e44f99ac87d9c847759dd0e2d2635ac7e61936a73204` — 477346 bytes — `08_MEDIA_AND_SENSOR_DATA/IMAGES/US_NAVY_UAP/DVIDS_7201780_UAP_2000w.jpg`
