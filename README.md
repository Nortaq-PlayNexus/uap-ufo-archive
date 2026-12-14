# UAP & UFO Intelligence Document Archive

A preservation-first, source-traceable archive of publicly releasable UFO / UAP records, government documents, historical case material, media, and research outputs.

**Repository:** `Nortaq-PlayNexus/uap-ufo-archive`  
**Status:** Active preservation archive; the current main snapshot contains 5,457 tracked archive paths across the 12 archive sectors.

## Mission

Preserve and organise source material without confusing the existence of a record with the truth of every statement inside it. The archive separates original source files from OCR, metadata, analysis, and publication outputs.

## Repository map

| Section | Purpose |
|---|---|
| `00_ARCHIVE_ADMINISTRATION` | Methodology, classification, naming, verification, scope |
| `01_PRIMARY_SOURCE_DOCUMENTS` | Agency-organised primary and official records |
| `02_HISTORICAL_UFO_CASES` | Historical cases and government investigation programmes |
| `03_MODERN_UAP_INCIDENTS` | Modern military and civilian incident collections |
| `04_INTELLIGENCE_AND_DISCLOSURE` | Declassification, FOIA, oversight, testimony |
| `05_INTERNATIONAL_UAP_RECORDS` | Records from non-US jurisdictions |
| `06_RESEARCH_AND_ANALYSIS` | Case studies, crosswalks, claims, timelines, contradictions |
| `07_SEARCHABLE_TEXT` | OCR, transcripts, extracted metadata, text indexes |
| `08_MEDIA_AND_SENSOR_DATA` | Images, video, radar, sonar, and other sensor material |
| `09_SOURCE_REGISTERS` | Machine-readable document and source registers |
| `10_INTEGRITY_AND_AUDITING` | Hash manifests, validation, ingestion and audit logs |
| `11_RESEARCH_PUBLICATIONS` | Reports, document guides, chronologies, publication outputs |

## Core archive rules

1. Preserve received originals unchanged. Do not silently rename, rewrite, optimise, or overwrite source files.
2. Record the original filename, source URL or provider, acquisition date, and available provenance.
3. Calculate SHA-256 for each ingested original and retain the result in the integrity manifest.
4. Keep OCR, extracted text, translations, annotations, and analysis separate from original source files.
5. Record duplicate copies and document versions as relationships; do not discard them merely because their hashes match or differ.
6. Grade provenance and evidentiary status explicitly. An official record can contain unverified claims, hearsay, errors, or preliminary assessments.
7. Preserve redactions and page order. Record missing pages and incomplete releases.
8. Do not publish personal information, unlawfully obtained material, classified material, or restricted derivatives. Review legal, privacy, copyright, and platform requirements before publication.
9. Distinguish facts stated by a source from independently corroborated facts and researcher interpretation.
10. Never represent an unverified report, allegation, or interpretation as an established finding.

## Document identifiers

Use stable archive identifiers such as `UAP-000001`. IDs are never recycled. The master register is the index of record; filenames are descriptive and may not be unique.

## Current snapshot

The current main snapshot contains 5,457 tracked paths under the 12 archive sectors, including 5,331 primary-source paths, 1,426 PDFs, and 3,895 visual records after extension classification. These counts describe repository contents, not authenticity or evidentiary conclusions. Source provenance and verification remain document-specific.

## Public portal

The archive is published as a static, searchable portal at [nortaq-playnexus.github.io/uap-ufo-archive](https://nortaq-playnexus.github.io/uap-ufo-archive/). GitHub Actions rebuilds its generated browser index from the committed tree on every push; `archive-data.js` is a generated convenience artifact, not the source of record.

## Historical bootstrap note

The initial repository commit established the directory structure, policies, and empty registers. Its statement that no documents had yet been collected describes that bootstrap state only; subsequent additive ingestion commits preserve source batches without changing the archive rules.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the policies in `00_ARCHIVE_ADMINISTRATION/` before adding material.

## License

The repository's original documentation and scripts are licensed under the MIT License unless otherwise stated. Third-party documents retain their own copyright, access, and reuse conditions. A repository license does not relicense source documents.
