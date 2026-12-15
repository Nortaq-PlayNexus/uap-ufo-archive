# Duplicate preflight: next official NASA/AARO/DVIDS batch

Date: 2026-12-15

The three candidate byte streams were checked before ingestion against the live repository at commit `c3165b4ffe6291321ceec6318b8825ff37d27c8a`. Destination-path checks found no matches. Candidate Git blob SHA-1 values were compared with all 5,592 tree entries returned by the GitHub recursive tree API; none matched. Candidate SHA-256 values were submitted to the repository Git LFS batch endpoint; all three returned `404 Object does not exist on the server`, so none matched an existing LFS object.

This is an exact-content duplicate check, not a claim that differently encoded or resized media are semantically unrelated.

## Candidate hashes

- `NASA-UAP-TOR-2023` — `825686173fa814d396c1e39ae9df0746b200bd01229644c295b1bfe03c8cf2c2` — 334079 bytes — `01_PRIMARY_SOURCE_DOCUMENTS/NASA/NASA_UAP_Independent_Study_Team_Terms_of_Reference_2023.pdf`
- `DVIDS-DOW-UAP-PR104` — `6727648ee0f9f94d03fb0887a6ca05349a7b9711b9210e3eac1059cf592c4804` — 7959105 bytes — `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/DOW-UAP-PR104_DOD_111830027.mp4`
- `DVIDS-DOW-UAP-PR134` — `137d56a21e19988116de1e93d76ee08184173004f075f5b94089cf4fd1dcf5b3` — 52521786 bytes — `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/DOW-UAP-PR134_DOD_111887390.mp4`
