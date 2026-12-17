# Local Markdown issue tracker

Use one directory per feature under `.scratch/<feature-slug>/`.

- Write the spec in `spec.md`.
- Give each ticket its own file in `issues/NN-<slug>.md`, starting at `01`.
- Record `Status:` near the top and append discussion under `## Comments`.

To publish, create the appropriate file and any missing directories.
To fetch a ticket, read its path or match its number within the feature.

## Wayfinding

Keep notes, decisions and open questions in `map.md`.
Put each question in a ticket with a `Type:` of `research`, `prototype`,
`grilling` or `task`. List dependencies as `Blocked by: NN, NN`.

Choose the lowest-numbered open, unclaimed ticket whose blockers are
all resolved. Save `Status: claimed` before starting work.

Append the answer under `## Answer`, set `Status: resolved` and add a
summary and ticket link under `## Decisions so far` in `map.md`.
