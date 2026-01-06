#!/usr/bin/env node

/**
 * Random Number CLI Tool
 * Outputs a random number
 */

function generateRandomNumber(min = 0, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function main() {
  const args = process.argv.slice(2);
  
  // Parse command line arguments
  let min = 0;
  let max = 100;
  
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
Random Number Generator CLI

Usage: random-number [options]

Options:
  --min <number>    Minimum value (default: 0)
  --max <number>    Maximum value (default: 100)
  -h, --help        Show this help message

Examples:
  random-number              Generate a random number between 0 and 100
  random-number --min 1 --max 10    Generate a random number between 1 and 10
    `);
    process.exit(0);
  }
  
  // Parse --min argument
  const minIndex = args.indexOf('--min');
  if (minIndex !== -1 && args[minIndex + 1]) {
    const parsedMin = parseInt(args[minIndex + 1], 10);
    if (!isNaN(parsedMin)) {
      min = parsedMin;
    }
  }
  
  // Parse --max argument
  const maxIndex = args.indexOf('--max');
  if (maxIndex !== -1 && args[maxIndex + 1]) {
    const parsedMax = parseInt(args[maxIndex + 1], 10);
    if (!isNaN(parsedMax)) {
      max = parsedMax;
    }
  }
  
  // Validate min/max
  if (min > max) {
    console.error('Error: --min cannot be greater than --max');
    process.exit(1);
  }
  
  const randomNumber = generateRandomNumber(min, max);
  console.log(randomNumber);
}

// Export for testing
if (require.main === module) {
  main();
} else {
  module.exports = { generateRandomNumber };
}
