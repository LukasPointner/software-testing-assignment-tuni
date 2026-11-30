import map from '../map.js';

describe('map', () => {

    const scenarios = [
        // Numeric arrays
        { array: [4, 8], iteratee: n => n * n, exp: [16, 64], name: 'square numbers' },
        { array: [1, 2, 3], iteratee: n => n * 2, exp: [2, 4, 6], name: 'double numbers' },
        { array: [5], iteratee: n => n * 2, exp: [10], name: 'single element' },
        { array: [-2, 0, 2], iteratee: n => n * n, exp: [4, 0, 4], name: 'negative numbers and zero' },
        { array: [-1, 0, 1], iteratee: n => n / 0, exp: [-Infinity, NaN, Infinity], name: 'division by zero' },

        // Different data types
        { array: ['a', 'b'], iteratee: s => s.toUpperCase(), exp: ['A', 'B'], name: 'strings' },
        { array: [true, false], iteratee: b => !b, exp: [false, true], name: 'booleans' },
        { array: [1, 'a', null], iteratee: v => v, exp: [1, 'a', null], name: 'mixed data types' },

        // Empty and missing arrays
        { array: [], iteratee: n => n * 2, exp: [], name: 'empty array' },
        { array: null, iteratee: n => n * 2, exp: [], name: 'null array' },
        { array: undefined, iteratee: n => n * 2, exp: [], name: 'undefined array' },

        // Iteratee arguments
        { array: [10, 20, 30], iteratee: (v, i) => i, exp: [0, 1, 2], name: 'index argument' },
        { array: [10, 20, 30], iteratee: (v, i, a) => a.length, exp: [3, 3, 3], name: 'array argument' },
    ];

    test.each(scenarios)('$name',
        ({ array, iteratee, exp }) => {
            expect(map(array, iteratee)).toEqual(exp);
        }
    );

    test('original array is not modified', () => {
        const array = [1, 2, 3];
        map(array, n => n * 2);
        expect(array).toEqual([1, 2, 3]);
    });

    test('returns a new array', () => {
        const array = [1, 2, 3];
        expect(map(array, n => n)).not.toBe(array);
    });
});