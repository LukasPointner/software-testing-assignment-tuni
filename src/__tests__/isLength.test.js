import isLength from '../isLength.js';

describe('isLength', () => {

    const scenarios = [
        // Valid lengths
        { value: 3, exp: true, name: 'positive integer' },
        { value: 0, exp: true, name: 'zero' },
        { value: -0, exp: true, name: 'negative zero' },

        // Boundary values
        { value: -1, exp: false, name: 'below lower boundary' },
        { value: Number.MAX_SAFE_INTEGER - 1, exp: true, name: 'below upper boundary' },
        { value: Number.MAX_SAFE_INTEGER, exp: true, name: 'upper boundary' },
        { value: Number.MAX_SAFE_INTEGER + 1, exp: false, name: 'above upper boundary' },

        // Invalid numbers
        { value: -0.5, exp: false, name: 'negative fraction' },
        { value: 3.14, exp: false, name: 'positive fraction' },
        { value: Number.MIN_VALUE, exp: false, name: 'smallest positive number' },
        { value: Infinity, exp: false, name: 'positive infinity' },
        { value: -Infinity, exp: false, name: 'negative infinity' },
        { value: NaN, exp: false, name: 'NaN' },

        // Invalid data types
        { value: '3', exp: false, name: 'numeric string' },
        { value: '', exp: false, name: 'empty string' },
        { value: null, exp: false, name: 'null' },
        { value: undefined, exp: false, name: 'undefined' },
        { value: true, exp: false, name: 'boolean' },
        { value: [], exp: false, name: 'array' },
        { value: {}, exp: false, name: 'object' },
        { value: 3n, exp: false, name: 'bigint' },
        { value: Symbol(), exp: false, name: 'symbol' },
    ];

    test.each(scenarios)('$name',
        ({ value, exp }) => {
            expect(isLength(value)).toBe(exp);
        }
    );
});