/**
 * @license MIT
 * @fileoverview Tests for 48-bit UUIDv7-style timestamp generator
 */

const { test, describe } = require('node:test');
const assert = require('node:assert');

// Set test environment to access internal helper before requiring
process.env.NODE_ENV = 'test';
const { generateTimestamp48, encodeTimestamp48 } = require('./timestamp.js');

describe('48-bit UUIDv7-style timestamp generator', () => {
  test('generateTimestamp48 returns exactly 8 Base64URL characters', () => {
    const result = generateTimestamp48();
    assert.strictEqual(result.length, 8);
    assert.match(result, /^[A-Za-z0-9_-]{8}$/);
  });

  test('encodeTimestamp48 known test vectors', () => {
    const vectors = [
      { value: 0, expected: 'AAAAAAAA' },
      { value: 1, expected: 'AAAAAAAB' },
      { value: 2, expected: 'AAAAAAAC' },
      { value: 999, expected: 'AAAAAAPn' },
      { value: 1696118400000, expected: 'AYroiOQA' }, // 2023-10-01T00:00:00Z
      { value: 1735689600000, expected: 'AZQfKXwA' }  // 2025-01-01T00:00:00Z
    ];
    for (const { value, expected } of vectors) {
      const out = encodeTimestamp48(value);
      assert.strictEqual(out, expected);
    }
  });

  test('big-endian byte order verification', () => {
    // 1 -> 00 00 00 00 00 01 -> AAAAAAAB
    assert.strictEqual(encodeTimestamp48(1), 'AAAAAAAB');
    // 256 -> 00 00 00 00 01 00 -> AAAAAAEA
    assert.strictEqual(encodeTimestamp48(256), 'AAAAAAEA');
  });

  test('throws for out-of-range inputs', () => {
    // negative
    assert.throws(() => encodeTimestamp48(-1), /out of 48-bit range/);
    // 2^48 overflow
    assert.throws(() => encodeTimestamp48(0x1000000000000), /out of 48-bit range/);
    // non-finite
    assert.throws(() => encodeTimestamp48(Infinity), /not a finite number/);
    assert.throws(() => encodeTimestamp48(NaN), /not a finite number/);
  });

  test('floats are floored', () => {
    assert.strictEqual(encodeTimestamp48(1.9), 'AAAAAAAB');
    assert.strictEqual(encodeTimestamp48(999.9), 'AAAAAAPn');
  });

  test('Base64URL has correct alphabet and no padding', () => {
    const out = generateTimestamp48();
    assert.match(out, /^[A-Za-z0-9_-]{8}$/);
    assert(!out.includes('='));
  });
});
