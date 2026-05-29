import { describe, it, expect } from 'vitest';
import { binarySearch, shuffle, deepEqual, levenshteinDistance } from '../../src/utils/algorithm.util';

describe('algorithm.util.ts', () => {
  describe('binarySearch', () => {
    it('should find the index of a target in a sorted array', () => {
      const arr = [1, 3, 5, 7, 9];
      expect(binarySearch(arr, 5)).toBe(2);
      expect(binarySearch(arr, 1)).toBe(0);
      expect(binarySearch(arr, 9)).toBe(4);
    });

    it('should return -1 if target is not found', () => {
      const arr = [1, 3, 5, 7, 9];
      expect(binarySearch(arr, 4)).toBe(-1);
      expect(binarySearch(arr, 10)).toBe(-1);
    });
  });

  describe('shuffle', () => {
    it('should return an array of the same length and elements', () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = shuffle(arr);
      expect(shuffled).toHaveLength(arr.length);
      expect(shuffled.slice().sort()).toEqual(arr.slice().sort());
    });

    it('should not mutate the original array', () => {
      const arr = [1, 2, 3];
      shuffle(arr);
      expect(arr).toEqual([1, 2, 3]);
    });
  });

  describe('deepEqual', () => {
    it('should return true for deeply equal objects', () => {
      expect(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })).toBe(true);
    });

    it('should return false for different objects', () => {
      expect(deepEqual({ a: 1, b: 2 }, { a: 1, b: 3 })).toBe(false);
      expect(deepEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    });

    it('should handle primitives and null correctly', () => {
      expect(deepEqual(1, 1)).toBe(true);
      expect(deepEqual('a', 'a')).toBe(true);
      expect(deepEqual(null, null)).toBe(true);
      expect(deepEqual(null, {})).toBe(false);
    });
  });

  describe('levenshteinDistance', () => {
    it('should calculate the correct distance', () => {
      expect(levenshteinDistance('kitten', 'sitting')).toBe(3);
      expect(levenshteinDistance('flaw', 'lawn')).toBe(2);
    });

    it('should handle empty strings', () => {
      expect(levenshteinDistance('', 'abc')).toBe(3);
      expect(levenshteinDistance('abc', '')).toBe(3);
      expect(levenshteinDistance('', '')).toBe(0);
    });
  });
});
