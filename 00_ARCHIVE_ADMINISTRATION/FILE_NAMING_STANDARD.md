# File Naming Standard

## Principles
- Preserve the original filename in metadata.
- Use descriptive, stable archive filenames for copies where renaming is operationally necessary.
- Never overwrite an existing file.
- Use ASCII uppercase agency and collection tokens, underscores, and a meaningful extension.
- Avoid unsupported claims in filenames (for example, do not label an item "proof").

## Suggested pattern
`AGENCY_YYYY_CASE_OR_TOPIC_DOCUMENTTYPE_ARCHIVEID.ext`

Example: `CIA_1947_ROSWELL_MEMORANDUM_UAP-000001.pdf`

If the date is unknown, use `UNDATED`. If the agency is uncertain, use `UNKNOWN_SOURCE`. Preserve official document identifiers in the filename only when they are known and accurately transcribed.

## Original names
Store the exact received filename in `original_filename` in the master register. Record any renamed archive copy in `archive_filename`.
