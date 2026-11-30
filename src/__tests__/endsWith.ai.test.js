import { describe, test, expect } from '@jest/globals';
import endsWith from '../endsWith.js';

describe('endsWith - AI-generated tests', () => {

    describe('Normal inputs - Equivalence partitioning', () => {

        test('returns true when the string ends with the target', () => {
            expect(endsWith('abc', 'c')).toBe(true);
        });

        test('returns false when the target occurs in the middle', () => {
            expect(endsWith('abc', 'b')).toBe(false);
        });

        test('returns false when the target occurs at the beginning', () => {
            expect(endsWith('abc', 'a')).toBe(false);
        });

        test('returns false when the target does not occur', () => {
            expect(endsWith('abc', 'x')).toBe(false);
        });

        test('supports targets containing multiple characters', () => {
            expect(endsWith('hello world', 'world')).toBe(true);
        });

        test('returns true when the target equals the entire string', () => {
            expect(endsWith('abc', 'abc')).toBe(true);
        });

        test('returns false when the target is longer than the string', () => {
            expect(endsWith('abc', 'abcd')).toBe(false);
        });

        test('supports repeated characters', () => {
            expect(endsWith('abbbb', 'bbb')).toBe(true);
        });

        test('supports whitespace', () => {
            expect(endsWith('hello ', ' ')).toBe(true);
        });

        test('supports special characters', () => {
            expect(endsWith('Hello!', '!')).toBe(true);
        });

        test('supports Unicode characters', () => {
            expect(endsWith('café', 'é')).toBe(true);
        });

        test('supports emoji characters', () => {
            expect(endsWith('Hello😊', '😊')).toBe(true);
        });
    });

    describe('Position parameter - Equivalence partitioning', () => {

        test('returns true when the target matches at the given position', () => {
            expect(endsWith('abc', 'b', 2)).toBe(true);
        });

        test('returns false when the target does not match at the given position', () => {
            expect(endsWith('abc', 'c', 2)).toBe(false);
        });

        test('supports multi-character targets at a given position', () => {
            expect(endsWith('abcdef', 'bc', 3)).toBe(true);
        });

        test('uses the string length when position is omitted', () => {
            expect(endsWith('abc', 'c')).toBe(true);
        });

        test('uses the string length when position is undefined', () => {
            expect(endsWith('abc', 'c', undefined)).toBe(true);
        });
    });

    describe('String and target lengths - Boundary value analysis', () => {

        test('returns false for an empty string and non-empty target', () => {
            expect(endsWith('', 'a')).toBe(false);
        });

        test('returns true for a matching single-character string', () => {
            expect(endsWith('a', 'a')).toBe(true);
        });

        test('returns false for a non-matching single-character string', () => {
            expect(endsWith('a', 'b')).toBe(false);
        });

        test('handles a target one character shorter than the string', () => {
            expect(endsWith('abc', 'bc')).toBe(true);
        });

        test('handles a target equal to the string length', () => {
            expect(endsWith('abc', 'abc')).toBe(true);
        });

        test('handles a target one character longer than the string', () => {
            expect(endsWith('abc', 'aabc')).toBe(false);
        });

        test('uses an empty string when string is undefined', () => {
            expect(endsWith(undefined, 'a')).toBe(false);
        });
    });

    describe('Position - Boundary value analysis', () => {

        test('returns false at position zero for a non-empty target', () => {
            expect(endsWith('abc', 'a', 0)).toBe(false);
        });

        test('handles position one', () => {
            expect(endsWith('abc', 'a', 1)).toBe(true);
        });

        test('handles position one below the string length', () => {
            expect(endsWith('abc', 'b', 2)).toBe(true);
        });

        test('handles position equal to the string length', () => {
            expect(endsWith('abc', 'c', 3)).toBe(true);
        });

        test('returns false when position is smaller than the target length', () => {
            expect(endsWith('abcd', 'ab', 1)).toBe(false);
        });

        test('handles position equal to the target length', () => {
            expect(endsWith('abcd', 'ab', 2)).toBe(true);
        });

        test('handles position one above the target length', () => {
            expect(endsWith('abcd', 'ab', 3)).toBe(false);
        });
    });

    describe('Edge cases - Assumed behavior', () => {

        // Assumption: matching is case-sensitive.
        test('returns false when the target has different capitalization', () => {
            expect(endsWith('abc', 'C')).toBe(false);
        });

        // Assumption: an empty target matches any string.
        test('returns true for an empty target', () => {
            expect(endsWith('abc', '')).toBe(true);
        });

        test('returns true when both string and target are empty', () => {
            expect(endsWith('', '')).toBe(true);
        });

        test('returns true for an empty target at position zero', () => {
            expect(endsWith('abc', '', 0)).toBe(true);
        });

        // Assumption: negative positions are clamped to zero.
        test('handles a negative position', () => {
            expect(endsWith('abc', 'a', -1)).toBe(false);
        });

        // Assumption: positions exceeding the string length
        // are clamped to the string length.
        test('handles position one above the string length', () => {
            expect(endsWith('abc', 'c', 4)).toBe(true);
        });

        test('handles a position far above the string length', () => {
            expect(endsWith('abc', 'c', 100)).toBe(true);
        });

        // Assumption: fractional positions are truncated.
        test('handles a fractional position', () => {
            expect(endsWith('abc', 'b', 2.9)).toBe(true);
        });

        // Assumption: infinite positions are clamped.
        test('handles positive infinity as position', () => {
            expect(endsWith('abc', 'c', Infinity)).toBe(true);
        });

        test('handles negative infinity as position', () => {
            expect(endsWith('abc', 'a', -Infinity)).toBe(false);
        });
    });

    describe('Invalid inputs - Assumed behavior', () => {

        // Assumption: numeric strings are converted to numbers.
        test('handles a numeric string as position', () => {
            expect(endsWith('abc', 'b', '2')).toBe(true);
        });

        // Assumption: invalid numeric positions are treated as zero.
        test('handles NaN as position', () => {
            expect(endsWith('abc', 'a', NaN)).toBe(false);
        });

        test('handles a non-numeric string as position', () => {
            expect(endsWith('abc', 'a', 'invalid')).toBe(false);
        });

        test('handles null as position', () => {
            expect(endsWith('abc', 'a', null)).toBe(false);
        });

        // Assumption: numeric and boolean inputs are converted to strings.
        test('handles a number as the input string', () => {
            expect(endsWith(123, '23')).toBe(true);
        });

        test('handles a number as the target', () => {
            expect(endsWith('123', 23)).toBe(true);
        });

        test('handles a boolean as the input string', () => {
            expect(endsWith(true, 'true')).toBe(true);
        });

        test('handles a boolean as the target', () => {
            expect(endsWith('value: false', false)).toBe(true);
        });

        // Assumption: a null input string is treated as empty.
        test('handles null as the input string', () => {
            expect(endsWith(null, '')).toBe(true);
        });

        // Assumption: a null target is converted to "null".
        test('handles null as the target', () => {
            expect(endsWith('value: null', null)).toBe(true);
        });

        // Assumption: an omitted target is converted to "undefined".
        test('handles an omitted target', () => {
            expect(endsWith('value: undefined')).toBe(true);
        });

        test('handles all arguments being omitted', () => {
            expect(endsWith()).toBe(false);
        });
    });
});