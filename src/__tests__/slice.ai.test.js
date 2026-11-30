import { describe, test, expect } from '@jest/globals';
import slice from '../slice.js';

describe('slice - AI-generated tests', () => {

    describe('Normal inputs - Equivalence partitioning', () => {

        test('returns a slice between start and end', () => {
            expect(slice([1, 2, 3, 4], 1, 3)).toStrictEqual([2, 3]);
        });

        test('excludes the element at the end position', () => {
            expect(slice([1, 2, 3, 4], 0, 2)).toStrictEqual([1, 2]);
        });

        test('returns elements from start to the end of the array', () => {
            expect(slice([1, 2, 3, 4], 2)).toStrictEqual([3, 4]);
        });

        test('returns the entire array when start and end are omitted', () => {
            expect(slice([1, 2, 3, 4])).toStrictEqual([1, 2, 3, 4]);
        });

        test('uses the default start when start is undefined', () => {
            expect(slice([1, 2, 3, 4], undefined, 2))
                .toStrictEqual([1, 2]);
        });

        test('uses the default end when end is undefined', () => {
            expect(slice([1, 2, 3, 4], 2, undefined))
                .toStrictEqual([3, 4]);
        });

        test('supports arrays containing strings', () => {
            expect(slice(['a', 'b', 'c'], 1, 3))
                .toStrictEqual(['b', 'c']);
        });

        test('supports arrays containing mixed data types', () => {
            expect(slice([1, 'a', true, null], 1, 4))
                .toStrictEqual(['a', true, null]);
        });

        test('supports arrays containing objects', () => {
            expect(slice([{ id: 1 }, { id: 2 }], 1, 2))
                .toStrictEqual([{ id: 2 }]);
        });

        test('preserves duplicate elements', () => {
            expect(slice([1, 2, 2, 3], 1, 3)).toStrictEqual([2, 2]);
        });
    });

    describe('Negative indices - Equivalence partitioning', () => {

        test('supports a negative start position', () => {
            expect(slice([1, 2, 3, 4], -2)).toStrictEqual([3, 4]);
        });

        test('supports a negative end position', () => {
            expect(slice([1, 2, 3, 4], 0, -1)).toStrictEqual([1, 2, 3]);
        });

        test('supports negative start and end positions', () => {
            expect(slice([1, 2, 3, 4], -3, -1)).toStrictEqual([2, 3]);
        });

        test('supports a negative start and positive end', () => {
            expect(slice([1, 2, 3, 4], -3, 3)).toStrictEqual([2, 3]);
        });

        test('supports a positive start and negative end', () => {
            expect(slice([1, 2, 3, 4], 1, -1)).toStrictEqual([2, 3]);
        });
    });

    describe('Start position - Boundary value analysis', () => {

        test('supports start equal to zero', () => {
            expect(slice([1, 2, 3, 4], 0)).toStrictEqual([1, 2, 3, 4]);
        });

        test('supports start equal to one', () => {
            expect(slice([1, 2, 3, 4], 1)).toStrictEqual([2, 3, 4]);
        });

        test('supports start one below the array length', () => {
            expect(slice([1, 2, 3, 4], 3)).toStrictEqual([4]);
        });

        test('returns an empty array when start equals array length', () => {
            expect(slice([1, 2, 3, 4], 4)).toStrictEqual([]);
        });

        test('supports start equal to negative one', () => {
            expect(slice([1, 2, 3, 4], -1)).toStrictEqual([4]);
        });

        test('supports start equal to negative array length', () => {
            expect(slice([1, 2, 3, 4], -4)).toStrictEqual([1, 2, 3, 4]);
        });

        test('supports start one above negative array length', () => {
            expect(slice([1, 2, 3, 4], -3)).toStrictEqual([2, 3, 4]);
        });
    });

    describe('End position - Boundary value analysis', () => {

        test('returns an empty array when end equals zero', () => {
            expect(slice([1, 2, 3, 4], 0, 0)).toStrictEqual([]);
        });

        test('supports end equal to one', () => {
            expect(slice([1, 2, 3, 4], 0, 1)).toStrictEqual([1]);
        });

        test('supports end one below the array length', () => {
            expect(slice([1, 2, 3, 4], 0, 3))
                .toStrictEqual([1, 2, 3]);
        });

        test('supports end equal to array length', () => {
            expect(slice([1, 2, 3, 4], 0, 4))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('supports end equal to negative one', () => {
            expect(slice([1, 2, 3, 4], 0, -1))
                .toStrictEqual([1, 2, 3]);
        });

        test('supports end equal to negative array length', () => {
            expect(slice([1, 2, 3, 4], 0, -4)).toStrictEqual([]);
        });

        test('supports end one above negative array length', () => {
            expect(slice([1, 2, 3, 4], 0, -3)).toStrictEqual([1]);
        });
    });

    describe('Edge cases', () => {

        test('returns an empty array when the input array is empty', () => {
            expect(slice([])).toStrictEqual([]);
        });

        test('supports explicit positions on an empty array', () => {
            expect(slice([], 0, 0)).toStrictEqual([]);
        });

        test('supports an array containing a single element', () => {
            expect(slice([1])).toStrictEqual([1]);
        });

        test('returns an empty slice of a single-element array', () => {
            expect(slice([1], 1)).toStrictEqual([]);
        });

        test('returns one element when end equals start plus one', () => {
            expect(slice([1, 2, 3, 4], 2, 3)).toStrictEqual([3]);
        });

        test('returns an empty array when start equals end', () => {
            expect(slice([1, 2, 3, 4], 2, 2)).toStrictEqual([]);
        });

        test('returns an empty array for equal normalized positions', () => {
            expect(slice([1, 2, 3, 4], 2, -2)).toStrictEqual([]);
        });

        test('preserves explicitly undefined elements', () => {
            expect(slice([1, undefined, 3], 0, 3))
                .toStrictEqual([1, undefined, 3]);
        });
    });

    describe('Sparse arrays - Dense array requirement', () => {

        test('converts missing elements into undefined values', () => {
            const array = [1, , 3];

            expect(slice(array)).toStrictEqual([1, undefined, 3]);
        });

        test('returns a dense array when slicing a sparse array', () => {
            const array = [1, , 3, , 5];

            expect(slice(array, 1, 4))
                .toStrictEqual([undefined, 3, undefined]);
        });

        test('returns a dense array when all elements are missing', () => {
            const array = new Array(3);

            expect(slice(array))
                .toStrictEqual([undefined, undefined, undefined]);
        });

        test('creates an actual element at a previously empty position', () => {
            const result = slice([1, , 3]);

            expect(1 in result).toBe(true);
        });
    });

    describe('Out-of-range positions - Assumed behavior', () => {

        // Assumption: Out-of-range positions are handled
        // consistently with conventional array slicing.

        test('returns an empty array when start exceeds array length', () => {
            expect(slice([1, 2, 3, 4], 5)).toStrictEqual([]);
        });

        test('limits end to the array length', () => {
            expect(slice([1, 2, 3, 4], 0, 5))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('limits excessively negative start to zero', () => {
            expect(slice([1, 2, 3, 4], -5))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('limits excessively negative end to zero', () => {
            expect(slice([1, 2, 3, 4], 0, -5)).toStrictEqual([]);
        });

        test('returns an empty array when start is greater than end', () => {
            expect(slice([1, 2, 3, 4], 3, 1)).toStrictEqual([]);
        });

        test('returns an empty array for reversed negative positions', () => {
            expect(slice([1, 2, 3, 4], -1, -3)).toStrictEqual([]);
        });
    });

    describe('Invalid inputs - Assumed behavior', () => {

        // Assumption: Missing or null arrays are treated
        // as empty arrays.

        test('handles a missing array', () => {
            expect(slice()).toStrictEqual([]);
        });

        test('handles an undefined array', () => {
            expect(slice(undefined, 0, 2)).toStrictEqual([]);
        });

        test('handles a null array', () => {
            expect(slice(null, 0, 2)).toStrictEqual([]);
        });

        // Assumption: Non-array values without a length
        // are treated as empty arrays.

        test('handles a number instead of an array', () => {
            expect(slice(42, 0, 2)).toStrictEqual([]);
        });

        test('handles a boolean instead of an array', () => {
            expect(slice(true, 0, 2)).toStrictEqual([]);
        });

        test('handles a plain object instead of an array', () => {
            expect(slice({}, 0, 2)).toStrictEqual([]);
        });

        // Assumption: Numeric strings are converted to numbers.

        test('handles a numeric string as start', () => {
            expect(slice([1, 2, 3, 4], '2')).toStrictEqual([3, 4]);
        });

        test('handles a numeric string as end', () => {
            expect(slice([1, 2, 3, 4], 0, '2')).toStrictEqual([1, 2]);
        });

        // Assumption: NaN and non-numeric strings are treated as zero.

        test('handles NaN as start', () => {
            expect(slice([1, 2, 3, 4], NaN))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('handles NaN as end', () => {
            expect(slice([1, 2, 3, 4], 0, NaN)).toStrictEqual([]);
        });

        test('handles a non-numeric string as start', () => {
            expect(slice([1, 2, 3, 4], 'invalid'))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('handles a non-numeric string as end', () => {
            expect(slice([1, 2, 3, 4], 0, 'invalid')).toStrictEqual([]);
        });

        // Assumption: Fractional positions are truncated toward zero.

        test('handles a fractional start position', () => {
            expect(slice([1, 2, 3, 4], 1.5)).toStrictEqual([2, 3, 4]);
        });

        test('handles a fractional end position', () => {
            expect(slice([1, 2, 3, 4], 0, 2.5)).toStrictEqual([1, 2]);
        });

        // Assumption: Infinite positions are treated
        // as out-of-range positions.

        test('handles positive infinity as start', () => {
            expect(slice([1, 2, 3, 4], Infinity)).toStrictEqual([]);
        });

        test('handles negative infinity as start', () => {
            expect(slice([1, 2, 3, 4], -Infinity))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('handles positive infinity as end', () => {
            expect(slice([1, 2, 3, 4], 0, Infinity))
                .toStrictEqual([1, 2, 3, 4]);
        });

        test('handles negative infinity as end', () => {
            expect(slice([1, 2, 3, 4], 0, -Infinity))
                .toStrictEqual([]);
        });
    });

    describe('Array mutation - Assumed behavior', () => {

        // Assumption: Like conventional array slicing,
        // the function does not modify the original array
        // and returns a new array.

        test('does not modify the original array', () => {
            const array = [1, 2, 3, 4];

            slice(array, 1, 3);

            expect(array).toStrictEqual([1, 2, 3, 4]);
        });

        test('returns a new array when slicing the entire array', () => {
            const array = [1, 2, 3, 4];
            const result = slice(array);

            expect(result).not.toBe(array);
        });
    });
});