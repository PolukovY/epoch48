# AI Prompts Log

This document records all prompts and responses used to build this repository.

- Model(s): OpenAI GPT-5 (Cursor)
- Dates: 2025-08-26

## Session 1
- User prompt: Build a tiny, dependency-free Node.js package generating a 48-bit UUIDv7-style timestamp as 8-char Base64URL with tests, typings, docs, setup, and prompts log. Include known vectors and constraints.
- Assistant actions:
  - Created `timestamp.js` (reusable 6-byte Buffer, `writeUIntBE`, Base64URL replace, range checks).
  - Created `timestamp.d.ts` typings.
  - Created `timestamp.test.js` using Node `node:test` and `assert` with known vectors and overflow.
  - Created `bench.js` micro-benchmark using `process.hrtime.bigint()`.
  - Added `package.json` with scripts: `test`, `bench`, `lint`.
  - Added `README.md`, `SETUP.md`, `LICENSE`.

## Session 2
- User: npm test failed due to missing files. Assistant restored `package.json` and `README.md` with scripts and quick-start.

## Session 3
- Optimization: Removed unnecessary `=` trim for 6-byte input (Base64 yields exactly 8 chars per RFC 4648). Added RFC references to README.

## Pipeline Summary (who generated what)
- GPT-5 (Cursor): Authored all source files (`timestamp.js`, `timestamp.d.ts`), tests (`timestamp.test.js`), benchmark (`bench.js`), metadata (`package.json`), and docs (`README.md`, `SETUP.md`, `LICENSE`, this log). No human-authored code was hand-written; all edits were produced via AI tooling within Cursor.

References: RFC 4648 §4 (Base64), §5 (Base64URL).

