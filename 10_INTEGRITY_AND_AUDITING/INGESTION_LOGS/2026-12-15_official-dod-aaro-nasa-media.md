# Ingestion log: official AARO, NASA, and DVIDS media batch

- **Date:** 2026-12-15
- **Repository base snapshot:** `0f59ad233c7b5fc9d3ebfd3d81e2dae1dc533263`.
- **Official reports:** two AARO/DoD reports and one NASA UAP Independent Study Team report were retrieved over HTTP 200 from official AARO/NASA portals and preserved unchanged.
- **Official videos:** DVIDS pages 1030274 and 1030277 identify the media as AARO-credited videos; the pages state that the reports were submitted by U.S. Central Command. The MP4 objects were retrieved unchanged from DVIDS CDN URLs.
- **Official images:** DVIDS photo IDs 7201347 and 7201780 identify U.S. Navy images. The stored JPEGs are public `2000w_q95` web renditions, explicitly labelled derived renditions rather than claims about the original camera files.
- **Provenance:** NARA/DVIDS/AARO/NASA custodians and the originating agency or office are distinguished in `09_SOURCE_REGISTERS/OFFICIAL_DOD_AARO_NASA_MEDIA_20261215.tsv`.
- **Integrity:** seven source-object hashes and sizes are in the batch register and appended to `10_INTEGRITY_AND_AUDITING/SHA256_MANIFEST.csv`; the three report PDFs and two MP4 files are tracked with Git LFS.
- **Scope:** no classified, restricted, or weakly sourced material was included; no existing local source files were modified or deleted.
