# timestamp48

Fast, dependency-free 48-bit UUIDv7-style timestamp encoded as an 8-character Base64URL string.

## What is a 48-bit UUIDv7 timestamp?
UUIDv7 defines its timestamp field as milliseconds since Unix epoch stored in 48 bits. This module encodes those 6 bytes (big-endian) into Base64URL, yielding exactly 8 characters.

- 48 bits = 6 bytes
- 6 bytes in Base64 = 8 characters (4 chars per 3 bytes)
- Base64URL alphabet: `A–Z a–z 0–9 - _`
- No padding: for 6-byte input, there is no `=` padding; per RFC 4648 §4/§5

References:
- RFC 4122 (UUID) for context on variant v7
- RFC 4648 §5 (Base64URL), §4 (Base64 padding rules)

## Quick Start
- Requires Node.js >= 18
- No dependencies

### Install (local dev)
```bash
# from repo root
npm install   # no deps; creates package-lock.json
```

### Run tests
```bash
npm test
```
This uses Node's built-in test runner (`node --test`).

### Run benchmark
```bash
npm run bench
```

## Usage in code
```js
const { generateTimestamp48 } = require('./timestamp');
console.log(generateTimestamp48()); // e.g. "AZQfKXwA"
```

## Correctness & Encoding
- Big-endian bytes using `Buffer.writeUIntBE(value, 0, 6)`.
- Base64URL transform: replace `+ -> -`, `/ -> _`.
- With 6 bytes input, Base64 encodes to exactly 8 characters; no padding occurs.

Known vectors (value → Base64URL):
- 0 → `AAAAAAAA`
- 1 → `AAAAAAAB`
- 2 → `AAAAAAAC`
- 999 → `AAAAAAPn`
- 1696118400000 (2023-10-01T00:00:00Z) → `AYroiOQA`
- 1735689600000 (2025-01-01T00:00:00Z) → `AZQfKXwA`

## Performance
A reusable 6-byte buffer minimizes allocations. On a modern desktop CPU, throughput should be in the multi‑million ops/sec range.

Run the micro-benchmark:
```bash
npm run bench
```
Document your measured throughput here (example): ~6.5M ops/sec (Node 22 on Apple M2).
