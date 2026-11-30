import toInteger from '../toInteger.js';

describe('toInteger', () => {

    const scenarios = [
        // Integers
        { value: 42, exp: 42, name: 'positive integer' },
        { value: -42, exp: -42, name: 'negative integer' },
        { value: 0, exp: 0, name: 'zero' },
        { value: -0, exp: -0, name: 'negative zero' },

        // Decimal numbers
        { value: 3.2, exp: 3, name: 'positive decimal' },
        { value: 3.9, exp: 3, name: 'positive decimal without rounding' },
        { value: -3.2, exp: -3, name: 'negative decimal' },
        { value: -3.9, exp: -3, name: 'negative decimal without rounding' },
        { value: 0.9, exp: 0, name: 'positive decimal below one' },
        { value: -0.9, exp: 0, name: 'negative decimal above minus one' },

        // Boundary and special values
        { value: Number.MIN_VALUE, exp: 0, name: 'minimum positive number' },
        { value: Number.MAX_VALUE, exp: Number.MAX_VALUE, name: 'maximum number' },
        { value: Number.MAX_SAFE_INTEGER, exp: Number.MAX_SAFE_INTEGER, name: 'maximum safe integer' },
        { value: Number.MIN_SAFE_INTEGER, exp: Number.MIN_SAFE_INTEGER, name: 'minimum safe integer' },
        { value: Infinity, exp: Number.MAX_VALUE, name: 'positive infinity' },
        { value: -Infinity, exp: -Number.MAX_VALUE, name: 'negative infinity' },
        { value: NaN, exp: 0, name: 'NaN' },

        // Strings
        { value: '42', exp: 42, name: 'integer string' },
        { value: '3.9', exp: 3, name: 'decimal string' },
        { value: '-3.9', exp: -3, name: 'negative decimal string' },
        { value: '  5.8  ', exp: 5, name: 'string with whitespace' },
        { value: '0b101', exp: 5, name: 'binary string' },
        { value: '0o17', exp: 15, name: 'octal string' },
        { value: '0x10', exp: 16, name: 'hexadecimal string' },
        { value: 'abc', exp: 0, name: 'invalid string' },
        { value: '', exp: 0, name: 'empty string' },

        // Other data types
        { value: true, exp: 1, name: 'boolean true' },
        { value: false, exp: 0, name: 'boolean false' },
        { value: null, exp: 0, name: 'null' },
        { value: undefined, exp: 0, name: 'undefined' },
        { value: Symbol('x'), exp: 0, name: 'symbol' },
       
        // BigInt conversion
        { value: 5n, exp: 5, name: 'positive bigint', skip: 'Issue #6' },
        { value: -5n, exp: -5, name: 'negative bigint', skip: 'Issue #6' },
        { value: 0n, exp: 0, name: 'zero bigint' },

        // Arrays and objects
        { value: [], exp: 0, name: 'empty array' },
        { value: [3.9], exp: 3, name: 'single element array' },
        { value: [1, 2], exp: 0, name: 'multiple element array' },
        { value: {}, exp: 0, name: 'empty object' },
        { value: { valueOf: () => 7.8 }, exp: 7, name: 'object with valueOf' },
    ];

    const active = scenarios.filter(s => !s.skip);
    const skipped = scenarios.filter(s => s.skip);

    test.each(active)('$name',
        ({ value, exp }) => {
            expect(toInteger(value)).toBe(exp);
        }
    );

    test.skip.each(skipped)('$name',
        ({ value, exp }) => {
            expect(toInteger(value)).toBe(exp);
        }
    );
});