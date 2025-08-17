# Changelog: Manage Port with .env

**Date:** 2025-08-17T06:10:25.135Z

## Changes

- **feat:** Use `.env` to manage the port instead of a hardcoded value.
- **refactor:** Updated `src/index.ts` to use `dotenv` to load the port from the `.env` file.
- **build:** Added `dotenv` as a dependency.