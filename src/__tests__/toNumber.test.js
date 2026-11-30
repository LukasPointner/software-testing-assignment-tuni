import toNumber from '../toNumber.js';

describe('toNumber', () => {

    const scenarios = [
        // Numbers
        { value: 42, exp: 42, name: 'positive integer' },
        { value: -42, exp: -42, name: 'negative integer' },
        { value: 3.2, exp: 3.2, name: 'decimal number' },
        { value: 0, exp: 0, name: 'zero' },
        { value: -0, exp: -0, name: 'negative zero' },
        { value: Number.MIN_VALUE, exp: Number.MIN_VALUE, name: 'minimum positive number' },
        { value: Number.MAX_VALUE, exp: Number.MAX_VALUE, name: 'maximum number' },
        { value: Infinity, exp: Infinity, name: 'positive infinity' },
        { value: -Infinity, exp: -Infinity, name: 'negative infinity' },
        { value: NaN, exp: NaN, name: 'NaN' },

        // Numeric strings
        { value: '42', exp: 42, name: 'integer string' },
        { value: '-3.2', exp: -3.2, name: 'negative decimal string' },
        { value: '  42  ', exp: 42, name: 'string with whitespace' },
        { value: '1e3', exp: 1000, name: 'scientific notation' },
        { value: '-0', exp: -0, name: 'negative zero string' },
        { value: 'Infinity', exp: Infinity, name: 'infinity string' },
        { value: '', exp: 0, name: 'empty string' },
        { value: '   ', exp: 0, name: 'whitespace string' },

        // Different number systems
        { value: '0b101', exp: 5, name: 'binary string' },
        { value: '0B11', exp: 3, name: 'uppercase binary string' },
        { value: '0o17', exp: 15, name: 'octal string' },
        { value: '0O10', exp: 8, name: 'uppercase octal string' },
        { value: '0x10', exp: 16, name: 'hexadecimal string' },

        // Invalid strings
        { value: 'abc', exp: NaN, name: 'invalid string' },
        { value: '12abc', exp: NaN, name: 'partially numeric string' },
        { value: '0b102', exp: NaN, name: 'invalid binary string' },
        { value: '0o8', exp: NaN, name: 'invalid octal string' },
        { value: '-0x10', exp: NaN, name: 'negative hexadecimal string' },
        { value: '+0x10', exp: NaN, name: 'positive signed hexadecimal string' },

        // Other primitive types
        { value: true, exp: 1, name: 'boolean true' },
        { value: false, exp: 0, name: 'boolean false' },
        { value: null, exp: 0, name: 'null' },
        { value: undefined, exp: NaN, name: 'undefined' },
        { value: Symbol('x'), exp: NaN, name: 'symbol' },

        // BigInt conversion: assumed behavior based on Number()
        { value: 5n, exp: 5, name: 'positive bigint', skip: 'Issue #6' },
        { value: -5n, exp: -5, name: 'negative bigint', skip: 'Issue #6' },
        { value: 0n, exp: 0, name: 'zero bigint', skip: 'Issue #6' },

        // Arrays
        { value: [], exp: 0, name: 'empty array' },
        { value: [5], exp: 5, name: 'single element array' },
        { value: [1, 2], exp: NaN, name: 'multiple element array' },

        // Objects
        { value: {}, exp: NaN, name: 'empty object' },
        { value: new Number(5), exp: 5, name: 'number object' },
        { value: Object(Symbol('x')), exp: NaN, name: 'symbol object' },
        { value: { valueOf: () => 7 }, exp: 7, name: 'valueOf returns number' },
        { value: { valueOf: () => 0 }, exp: 0, name: 'valueOf returns zero' },
        { value: { valueOf: () => '8.5' }, exp: 8.5, name: 'valueOf returns string' },
        { value: { valueOf: null, toString: () => '12' }, exp: 12, name: 'object without callable valueOf' },
    ];

    const active = scenarios.filter(s => !s.skip);
    const skipped = scenarios.filter(s => s.skip);

    test.each(active)('$name',
        ({ value, exp }) => {
            expect(toNumber(value)).toBe(exp);
        }
    );

    test.skip.each(skipped)('$name',
        ({ value, exp }) => {
            expect(toNumber(value)).toBe(exp);
        }
    );
});