const { generateRandomNumber } = require('../bin/random-number.js');

describe('Random Number Generator', () => {
  describe('generateRandomNumber', () => {
    test('should generate a number within default range (0-100)', () => {
      const result = generateRandomNumber();
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(100);
      expect(Number.isInteger(result)).toBe(true);
    });

    test('should generate a number within custom range', () => {
      const min = 10;
      const max = 20;
      const result = generateRandomNumber(min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
      expect(Number.isInteger(result)).toBe(true);
    });

    test('should generate a number when min equals max', () => {
      const min = 50;
      const max = 50;
      const result = generateRandomNumber(min, max);
      expect(result).toBe(50);
    });

    test('should handle negative numbers', () => {
      const min = -100;
      const max = -50;
      const result = generateRandomNumber(min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
      expect(Number.isInteger(result)).toBe(true);
    });

    test('should handle negative to positive range', () => {
      const min = -10;
      const max = 10;
      const result = generateRandomNumber(min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
      expect(Number.isInteger(result)).toBe(true);
    });

    test('should generate different numbers over multiple calls', () => {
      const results = new Set();
      for (let i = 0; i < 100; i++) {
        results.add(generateRandomNumber(1, 100));
      }
      // With 100 calls in range 1-100, we should get multiple different values
      expect(results.size).toBeGreaterThan(1);
    });

    test('should generate a number with large range', () => {
      const min = 1;
      const max = 1000000;
      const result = generateRandomNumber(min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
      expect(Number.isInteger(result)).toBe(true);
    });
  });
});
