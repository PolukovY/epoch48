/**
 * @license MIT
 * @fileoverview Micro-benchmark for 48-bit UUIDv7-style timestamp generator
 */

const { generateTimestamp48 } = require('./timestamp.js');

// Benchmark configuration
const ITERATIONS = 10000000; // 10 million iterations
const WARMUP_ITERATIONS = 100000; // 100k warmup iterations

function runBenchmark() {
  console.log('🚀 Starting 48-bit timestamp generation benchmark...\n');
  
  // Warmup phase
  console.log(`🔥 Warming up with ${WARMUP_ITERATIONS.toLocaleString()} iterations...`);
  const warmupStart = process.hrtime.bigint();
  
  for (let i = 0; i < WARMUP_ITERATIONS; i++) {
    generateTimestamp48();
  }
  
  const warmupEnd = process.hrtime.bigint();
  const warmupTime = Number(warmupEnd - warmupStart) / 1e6; // Convert to milliseconds
  console.log(`   Warmup completed in ${warmupTime.toFixed(2)}ms\n`);
  
  // Actual benchmark phase
  console.log(`📊 Running benchmark with ${ITERATIONS.toLocaleString()} iterations...`);
  const benchmarkStart = process.hrtime.bigint();
  
  for (let i = 0; i < ITERATIONS; i++) {
    generateTimestamp48();
  }
  
  const benchmarkEnd = process.hrtime.bigint();
  const benchmarkTime = Number(benchmarkEnd - benchmarkStart) / 1e6; // Convert to milliseconds
  const opsPerSecond = (ITERATIONS / benchmarkTime) * 1000;
  
  console.log('\n📈 Results:');
  console.log(`   Total time: ${benchmarkTime.toFixed(2)}ms`);
  console.log(`   Operations: ${ITERATIONS.toLocaleString()}`);
  console.log(`   Throughput: ${opsPerSecond.toLocaleString()} ops/sec`);
  console.log(`   Average: ${(benchmarkTime / ITERATIONS * 1000).toFixed(3)}μs per operation`);
  
  // Performance assessment
  console.log('\n🎯 Performance Assessment:');
  if (opsPerSecond >= 5000000) {
    console.log('   ✅ Excellent: ≥5M ops/sec (target achieved)');
  } else if (opsPerSecond >= 1000000) {
    console.log('   ⚠️  Good: ≥1M ops/sec (below target but acceptable)');
  } else {
    console.log('   ❌ Below target: <1M ops/sec (needs optimization)');
  }
  
  // Sample output verification
  console.log('\n🔍 Sample outputs:');
  for (let i = 0; i < 5; i++) {
    const sample = generateTimestamp48();
    console.log(`   ${i + 1}. ${sample} (length: ${sample.length})`);
  }
  
  console.log('\n✨ Benchmark completed!');
}

// Run the benchmark
if (require.main === module) {
  runBenchmark();
}

