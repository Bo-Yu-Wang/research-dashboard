# Repository conventions

Paper titles in `data.js` must use Title Case for all existing and future papers. Capitalize content words and each content word in hyphenated terms. Keep articles, conjunctions, and prepositions lowercase except at the start of a title or subtitle after a colon. Preserve acronyms such as IS and TIRA-CL. See the paper title convention in README.md.

The Gantt chart must always show seven consecutive months ending at `dashboard.timeline.end` (`YYYY-MM`). When the user updates the ending month, update only that value; earlier months roll out automatically. Hide task rows with no periods overlapping the visible window; preserve their source records and existing color assignments. Task periods remain inclusive ISO date ranges.
