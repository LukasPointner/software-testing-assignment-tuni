import { describe, expect, test } from '@jest/globals';
import endsWith from '../endsWith.js';

describe('endsWith - AI-generated tests', () => {
  describe('Valid strings and targets (equivalence partitioning)', () => {
    test.each([
      ['abc', 'c', true],
      ['abc', 'b', false],
      ['abc', 'bc', true],
      ['abc', 'ab', false],
      ['abc', 'x', false],
      ['abc', 'abc', true],
      ['abc', 'abd', false],
      ['abc', 'abcd', false],
      ['abc', '', true],
      ['', '', true],
      ['', 'a', false],
      ['a', 'a', true],
      ['a', 'b', false],
      ['abc', 'C', false],
      ['hello ', ' ', true],
      ['hello\n', '\n', true],
      ['café', 'fé', true],
      ['hello😀', '😀', true],
    ])('endsWith(%p, %p) returns %p', (string, target, expected) => {
      expect(endsWith(string, target)).toBe(expected);
    });
  });

  // Empty targets match an empty suffix; out-of-range positions are
  // assumed to clamp to [0, string.length], as in the supplied source.
  describe('Position and target-length boundaries (BVA)', () => {
    test.each([
      ['b', undefined, false], // Explicit default position
      ['b', 2, true],          // Documented position example
      ['b', 1, false],
      ['b', 3, false],
      ['a', -1, false],        // Below zero
      ['a', 0, false],         // At zero
      ['c', 0, false],
      ['c', -1, false],
      ['a', 1, true],          // Immediately above zero
      ['c', 2, false],         // length - 1
      ['c', 3, true],          // length
      ['c', 4, true],          // length + 1
      ['ab', 1, false],        // target.length - 1
      ['ab', 2, true],         // target.length
      ['ab', 3, false],        // target.length + 1
      ['abc', 2, false],
      ['abc', 3, true],
      ['', -1, true],
      ['', 0, true],
      ['', 1, true],
      ['', 2, true],
      ['', 3, true],
      ['', 4, true],
    ])('endsWith("abc", %p, %p) returns %p', (target, position, expected) => {
      expect(endsWith('abc', target, position)).toBe(expected);
    });

    test.each([
      ['', -1, true],
      ['', 0, true],
      ['', 1, true],
      ['a', 0, false],
      ['a', 1, false],
    ])('endsWith("", %p, %p) returns %p', (target, position, expected) => {
      expect(endsWith('', target, position)).toBe(expected);
    });
  });

  // Assumption: unspecified position values follow the implementation's
  // numeric coercion, clamping, and JavaScript String.prototype.slice rules.
  describe('Special and out-of-range positions (white-box)', () => {
    test.each([
      ['a', -10, false],
      ['', -10, true],
      ['c', 100, true],
      ['c', Infinity, true],
      ['a', -Infinity, false],
      ['', -Infinity, true],
      ['a', NaN, false],
      ['c', NaN, false],
      ['', NaN, true],
      ['a', 'invalid', false],
      ['', 'invalid', true],
      ['b', '2', true],
      ['a', null, false],
      ['c', null, false],
      ['', null, true],
      ['a', true, true],
      ['a', false, false],
      ['c', false, false],
      ['a', 0.9, false],
      ['a', 1.9, true],
      ['b', 2.9, true],
    ])('endsWith("abc", %p, %p) returns %p', (target, position, expected) => {
      expect(endsWith('abc', target, position)).toBe(expected);
    });

    test('positions count UTF-16 code units rather than Unicode code points', () => {
      expect(endsWith('A😀B', '😀', 3)).toBe(true);
      expect(endsWith('A😀B', '😀', 2)).toBe(false);
    });
  });

  // Assumption: unsupported types have no documented behavior. These tests
  // characterize the supplied implementation, not a general API guarantee.
  describe('Missing and invalid arguments', () => {
    test('throws when all arguments are omitted', () => {
      expect(() => endsWith()).toThrow(TypeError);
    });

    test('throws for undefined source despite the documented empty default', () => {
      expect(() => endsWith(undefined, '')).toThrow(TypeError);
    });

    test('throws for null source', () => {
      expect(() => endsWith(null, 'a')).toThrow(TypeError);
    });

    test('throws when target is omitted', () => {
      expect(() => endsWith('abc')).toThrow(TypeError);
    });

    test.each([undefined, null])('throws for target %p', (target) => {
      expect(() => endsWith('abc', target)).toThrow(TypeError);
    });

    test.each([123, true, {}])('returns false for source %p', (string) => {
      expect(endsWith(string, 'a')).toBe(false);
    });

    test.each([123, true, {}])('returns false for target %p', (target) => {
      expect(endsWith('abc', target)).toBe(false);
    });

    test('throws for an object with length but no slice method', () => {
      expect(() => endsWith({ length: 3 }, 'c')).toThrow(TypeError);
    });

    test('returns false without invoking slice when the start is negative', () => {
      expect(endsWith({ length: 0 }, 'c')).toBe(false);
    });

    test('allows a single-element array target due to loose equality', () => {
      expect(endsWith('abc', ['c'])).toBe(true);
    });

    test.each([Symbol('position'), 2n])('throws for position %p', (position) => {
      expect(() => endsWith('abc', 'b', position)).toThrow(TypeError);
    });
  });
});