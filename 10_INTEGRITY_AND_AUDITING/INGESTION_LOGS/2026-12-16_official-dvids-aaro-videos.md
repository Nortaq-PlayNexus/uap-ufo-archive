# Ingestion log: bounded official DVIDS/AARO video batch

- **Date:** 2026-12-16
- **Repository base snapshot:** `a1ff6a63ecc7193b2ae6d7dc7e8558ad836a9620`.
- **Official source pages:** DVIDS/AARO pages 1030270 (DOW-UAP-PR166) and 1023416 (LLE-UAP-PR004) identify the All Domain Anomaly Resolution Office as the credited unit. The pages describe the report submitters and provide the public MP4 source URLs.
- **Originators and custodian:** The register distinguishes the U.S. Central Command / local law-enforcement report submitters and AARO credit from DVIDS as the distribution custodian. The files are preserved as DVIDS-hosted source objects, not claims about sensor-original bytes.
- **Media objects:** `DOW-UAP-PR166_DOD_112157906.mp4` is 10,014,641 bytes (20.900000 s container duration); `LLE-UAP-PR004_DOD_111985855.mp4` is 6,614,603 bytes (102.466667 s container duration). Total source bytes: 16,629,244.
- **Integrity:** Exact source/destination SHA-256 values, HTTP 200 retrievals, source-page hashes, media metadata, and register rows are recorded in `09_SOURCE_REGISTERS/OFFICIAL_DOD_AARO_NASA_MEDIA_20261215.tsv`, `09_SOURCE_REGISTERS/SOURCE_URL_REGISTER.csv`, and `10_INTEGRITY_AND_AUDITING/SHA256_MANIFEST.csv`. Both MP4 files use the repository-wide Git LFS rule.
- **Privacy and interpretation:** The LLE-PR004 source page states that AARO blurred the bottom half during the first two seconds to obscure protected information and cautions that its description is not an analytical judgment; those qualifications are retained in the provenance register.
- **Scope:** No classified, restricted, weakly sourced, or oversized collection was included; no existing local source files were modified or deleted.
