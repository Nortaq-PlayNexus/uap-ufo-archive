# Ingestion log: CIA MKNAOMI searchable text derivatives

- **Date:** 2026-12-14
- **Base snapshot:** `e14301f93e651d4938653f12510ee2dbcd654314`.
- **Objects:** 4 derived text files, totaling 34,718 bytes.
- **Source of record:** four official CIA MKNAOMI PDFs already present under `01_PRIMARY_SOURCE_DOCUMENTS/CIA/mknaomi/`; their LFS OIDs and sizes were read from the base commit.
- **Derivation source:** bounded local shared-source text files under `00_SHARED_SOURCES/02_CIA/`; exact extraction/OCR tooling was not recorded.
- **Provenance:** per-file source-relative names, source PDF paths, source LFS OIDs/sizes, byte counts, SHA-256 values, and derived status are in `09_SOURCE_REGISTERS/CIA_MKNAOMI_TEXT_20261214.tsv`.
- **Scope exclusions:** `cia_rdp96_00791.txt` was excluded because no matching source PDF exists in this archive snapshot; no Blue Book stills or unrelated DOD/TNA text was added.
- **Local originals:** retained; no source deletion or modification was performed.
