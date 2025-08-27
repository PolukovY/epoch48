/**
 * @license MIT
 * @fileoverview 48-bit UUIDv7-style timestamp generator
 */

// Reusable 6-byte buffer to avoid allocations
const timestampBuffer = Buffer.allocUnsafe(6);

/**
 * Encodes a 48-bit unsigned integer to Base64URL format
 * @param {number} value - 48-bit unsigned integer (0 to 2^48-1)
 * @returns {string} 8-character Base64URL string
 * @throws {Error} If value is out of range or not finite
 */
function encodeTimestamp48(value) {
  // Coerce to integer milliseconds and validate
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Value ${value} is out of 48-bit range (not a finite number)`);
  }
  const v = Math.floor(value);
  if (v < 0 || v > 0xFFFFFFFFFFFF) {
    throw new Error(`Value ${value} is out of 48-bit range (0 to ${0xFFFFFFFFFFFF})`);
  }

  // Write 48-bit value as big-endian bytes into the reusable buffer
  timestampBuffer.writeUIntBE(v, 0, 6);

  // Convert to base64 and transform to Base64URL.
  // Note: 6 bytes -> 8 base64 chars (no padding by definition), so no '=' trim needed.
  const b64 = timestampBuffer.toString('base64');
  return b64.replace(/\+/g, '-').replace(/\//g, '_');
}

/**
 * Generates a 48-bit UUIDv7-style timestamp encoded as Base64URL
 * @returns {string} 8-character Base64URL string representing current timestamp
 */
function generateTimestamp48() {
  return encodeTimestamp48(Date.now());
}

// Export the public API
module.exports = { generateTimestamp48 };

// Export helper for testing (when NODE_ENV=test)
if (process.env.NODE_ENV === 'test') {
  module.exports.encodeTimestamp48 = encodeTimestamp48;
}
