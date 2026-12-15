# Empty collection audit

Date: 2026-12-14

This audit distinguishes an empty scaffold from a missing source. A `.gitkeep` file is not evidence that a source exists or is missing.

## Collections populated by this batch

- `01_PRIMARY_SOURCE_DOCUMENTS/FBI/Bigfoot/` — one official FBI PDF.
- `02_HISTORICAL_UFO_CASES/PROJECT_BLUE_BOOK/` — two official NARA video objects.
- `02_HISTORICAL_UFO_CASES/ROSWELL_1947/` — two official NARA video objects.
- `02_HISTORICAL_UFO_CASES/OTHER_CASES/` — one Ford Presidential Library UFO-folder PDF and one explicitly labelled sea-serpent political-cartoon image.
- `03_MODERN_UAP_INCIDENTS/OTHER_INCIDENTS/` — one official NARA UAP PDF.
- `07_SEARCHABLE_TEXT/OCR/FBI_Bigfoot/` — 23 bounded OCR/search derivatives linked to the preserved FBI PDF; these are labelled derived, not originals.
- `07_SEARCHABLE_TEXT/OCR/NARA_BlueBook_293206371/` — five non-empty page-level OCR derivatives linked to the preserved NARA/US Air Force Project Bluebook artifact PDF; these are labelled derived, not originals.
- `01_PRIMARY_SOURCE_DOCUMENTS/US_AIR_FORCE/Project_Blue_Book/341_110677_Numerical_File_2-7341.pdf` and `07_SEARCHABLE_TEXT/OCR/NARA_BlueBook_646310271/` — one official NARA/US Air Force source PDF and eight non-empty page-level OCR derivatives for NAID 646310271; the OCR files are labelled derived, not originals.
- `01_PRIMARY_SOURCE_DOCUMENTS/DOD/AARO/` — two official AARO/DoD report PDFs with source hashes and provenance.
- `01_PRIMARY_SOURCE_DOCUMENTS/NASA/` — one official NASA UAP Independent Study Team report PDF and one official NASA UAP Independent Study Team Terms of Reference PDF with source hashes and provenance.
- `08_MEDIA_AND_SENSOR_DATA/VIDEO/DOD_AARO/` — four official AARO/DVIDS MP4 source objects.
- `08_MEDIA_AND_SENSOR_DATA/IMAGES/US_NAVY_UAP/` — two U.S. Navy/DVIDS image web renditions, explicitly labelled derived renditions rather than camera originals.
- `07_SEARCHABLE_TEXT/FULL_TEXT_INDEX/CIA_MKNAOMI/` — four bounded searchable-text derivatives linked to four preserved official CIA PDFs; these are labelled derived, not originals.
- `09_SOURCE_REGISTERS/` and `10_INTEGRITY_AND_AUDITING/` — provenance and validation records for the batches.

## Still empty by design

The remaining `.gitkeep` folders are not filled with invented material. They require a bounded, source-backed batch before ingestion: Battelle, Sign/Grudge, Rendlesham, Tehran, Washington 1952, FLIR1/Gimbal/GoFast/Nimitz/USS cases, international country collections, research registers, transcription layers, and sensor subcollections.

## Deferred large source set

The local `D:\THE JUICE\juice\dulce\navy\man\p1` download contains 11,680 NARA image files totaling approximately 216 GB. It is not included in this batch because it requires a separate storage/quota and agency/collection mapping decision.
