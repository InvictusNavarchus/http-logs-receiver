---
date: 2025-08-17
timestamp: 2025-08-17T06:20:43.248Z
---

# Implement Dual-File Logging System

## Change Summary

This change refactors the logging mechanism to store logs in two persistent files instead of creating a new file for each log entry. This provides a more organized and efficient way to manage log data.

## Implementation Details

The logging logic in `src/index.ts` has been updated to write to two different files in the `data/` directory:

1.  **`logs.jsonl`**: This file stores each incoming log as a single, minified JSON string on a new line. This format is efficient for parsing and data processing.
2.  **`logs_pretty.json`**: This file stores each log as a human-readable, prettified JSON object, making it easy to inspect individual log entries.

The `fs.appendFile` method is now used to add new entries to these files without overwriting existing content.

## Files Affected

- `src/index.ts`: Modified to implement the dual-file appending logic.