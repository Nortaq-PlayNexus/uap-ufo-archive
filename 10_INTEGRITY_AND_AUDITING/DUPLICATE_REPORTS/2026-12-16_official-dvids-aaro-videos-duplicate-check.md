# Duplicate preflight: bounded official DVIDS/AARO video batch

Date: 2026-12-16

The candidate streams were checked before ingestion against the live repository at commit `a1ff6a63ecc7193b2ae6d7dc7e8558ad836a9620`. The GitHub recursive tree returned 5,597 entries and was not truncated. Both destination paths were absent. Candidate Git blob SHA-1 values matched no tree blob, and candidate SHA-256 values were submitted to the repository Git LFS batch endpoint; both returned `404 Object does not exist on the server`.

This is an exact-content duplicate check, not a claim that differently encoded or edited media are semantically unrelated.

## Candidate hashes

- `DVIDS-DOW-UAP-PR166` — `4c1b065372a84803a900815bbd668816681d466c416d16f20c8f3126350109d7` — 10,014,641 bytes — Git blob SHA-1 `b3647747ce73760cf73fa9203b61a72ab582d7ce` — `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/DOW-UAP-PR166_DOD_112157906.mp4`
- `DVIDS-LLE-UAP-PR004` — `9e552721b947e80b3ff9b5609bc0a7eb520b34ef6faa74ff55a13b9a7cec3228` — 6,614,603 bytes — Git blob SHA-1 `622943e6d28a05f2e4de69a10f3242f2c1f854a4` — `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/LLE-UAP-PR004_DOD_111985855.mp4`
