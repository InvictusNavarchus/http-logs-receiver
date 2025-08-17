---
date: 2025-08-17
timestamp: 2025-08-17T06:16:31.290Z
---

# Store Received Logs in Data Folder

## Change Summary

This change modifies the log receiving endpoint to store all incoming logs as JSON files in the `data/` directory. Previously, logs were only printed to the console.

## Implementation Details

- Imported the `fs` and `path` modules in `src/index.ts`.
- Added logic to check for the existence of the `data/` directory at the application's root level and create it if it doesn't exist.
- In the `/logs` endpoint, instead of just logging to the console, the application now:
    1.  Generates a timestamp.
    2.  Creates a file path in the `data/` directory with the timestamp as the filename (e.g., `2025-08-17T06:16:31.290Z.json`).
    3.  Writes the received log data to this new JSON file.
- Error handling was added to respond with a 500 status code if writing the log file fails.

## Files Affected

- `src/index.ts`: Modified to implement the file-based logging.