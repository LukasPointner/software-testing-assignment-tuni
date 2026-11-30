import add from '../add.js';

describe('add', () => {

    const scenarios = [
        // Standard addition
        { a: 6, b: 4, exp: 10, name: 'positive integers' },
        { a: -5, b: 3, exp: -2, name: 'negative and positive integer' },
        { a: -5, b: -3, exp: -8, name: 'negative integers' },
        { a: 5, b: 0, exp: 5, name: 'addition with zero' },
        { a: 0, b: 0, exp: 0, name: 'two zeros' },
        { a: 1.25, b: 2.5, exp: 3.75, name: 'decimal numbers' },

        // Boundary and special values
        { a: Number.MAX_SAFE_INTEGER, b: 0, exp: Number.MAX_SAFE_INTEGER, name: 'maximum safe integer' },
        { a: Number.MAX_SAFE_INTEGER, b: 1, exp: Number.MAX_SAFE_INTEGER + 1, name: 'above maximum safe integer' },
        { a: Infinity, b: 5, exp: Infinity, name: 'positive infinity' },
        { a: -Infinity, b: 5, exp: -Infinity, name: 'negative infinity' },
        { a: Infinity, b: -Infinity, exp: NaN, name: 'opposite infinities' },
        { a: NaN, b: 5, exp: NaN, name: 'NaN as first argument' },
        { a: 5, b: NaN, exp: NaN, name: 'NaN as second argument' },

        // Missing arguments
        { a: undefined, b: undefined, exp: 0, name: 'both arguments undefined' },
        { a: 5, b: undefined, exp: 5, name: 'second argument undefined' },
        { a: undefined, b: 5, exp: 5, name: 'first argument undefined' },

        // Null and booleans
        { a: null, b: 5, exp: 5, name: 'null as first argument' },
        { a: 5, b: null, exp: 5, name: 'null as second argument' },
        { a: null, b: null, exp: 0, name: 'both arguments null' },
        { a: true, b: 2, exp: 3, name: 'boolean true' },
        { a: false, b: 2, exp: 2, name: 'boolean false' },

        // Strings
        { a: '2', b: '3', exp: '23', name: 'two strings' },
        { a: '2', b: 3, exp: '23', name: 'string and number' },
        { a: 2, b: '3', exp: '23', name: 'number and string' },
        { a: '', b: 5, exp: '5', name: 'empty string' },

        // Other data types
        { a: Symbol('x'), b: 5, exp: NaN, name: 'symbol' },
    ];

    test.each(scenarios)('$name',
        ({ a, b, exp }) => {
            expect(add(a, b)).toBe(exp);
        }
    );

    test('floating point addition', () => {
        expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
});