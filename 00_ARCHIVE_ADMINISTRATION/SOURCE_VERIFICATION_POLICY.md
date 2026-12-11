# Source Verification Policy

## Minimum provenance record
Record issuing agency/person, document title or description, document date, release date if known, source URL/provider, acquisition date, original filename, reference number, and chain-of-custody notes where available.

## Verification steps
1. Prefer official agency repositories, government archives, court/legislative records, or the issuing institution.
2. Preserve the exact downloaded bytes and calculate SHA-256.
3. Compare document identifiers, dates, page counts, pagination, headers, and redaction patterns against authoritative copies where possible.
4. Record whether verification was direct, comparative, or not possible.
5. Keep the verification method, reviewer, date, and limitations.

## Important distinctions
- An official hosting location does not prove every statement in a document.
- A scan may be official but incomplete or illegible.
- Matching hashes show byte identity, not independent corroboration.
- Different hashes do not necessarily mean different underlying documents; they may reflect scanning, compression, OCR, or redaction differences.

## Status vocabulary
Use `VERIFIED`, `PARTIALLY_VERIFIED`, `UNVERIFIED`, or `DISPUTED` in the verification-status field, with an explanatory note. Never infer verification solely from a filename or a repost.
