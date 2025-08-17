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
2.  **`logs_pretty.json`**: This file now stores all logs in a single, valid JSON array. Each time a new log is received, the application reads the file, adds the new log to the array, and writes the entire array back. This ensures the file is always a well-formed JSON document.

The `fs.appendFile` method is used for `logs.jsonl`, while `fs.readFile` and `fs.writeFile` are used to manage `logs_pretty.json`.

## Files Affected

- `src/index.ts`: Modified to implement the dual-file appending logic.