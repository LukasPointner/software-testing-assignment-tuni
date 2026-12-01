import { describe, test, expect } from '@jest/globals'
import slice from '../slice.js'

describe('slice - AI-generated tests', () => {
  const array = [1, 2, 3, 4]

  describe('Normal inputs and default parameters', () => {
    test('returns the entire array when both indices are omitted', () => {
      expect(slice(array)).toStrictEqual([1, 2, 3, 4])
    })

    test('returns elements from the specified start to the end', () => {
      expect(slice(array, 2)).toStrictEqual([3, 4])
    })

    test('returns elements between start and end, excluding end', () => {
      expect(slice(array, 1, 3)).toStrictEqual([2, 3])
    })

    test('returns the entire array with explicit full-range indices', () => {
      expect(slice(array, 0, 4)).toStrictEqual([1, 2, 3, 4])
    })

    test('defaults an undefined start to zero', () => {
      expect(slice(array, undefined, 2)).toStrictEqual([1, 2])
    })

    test('defaults an undefined end to the array length', () => {
      expect(slice(array, 2, undefined)).toStrictEqual([3, 4])
    })

    test('handles a single-element array', () => {
      expect(slice([1])).toStrictEqual([1])
    })

    test('handles an empty array', () => {
      expect(slice([])).toStrictEqual([])
    })

    test('handles an empty array with explicit indices', () => {
      expect(slice([], 0, 3)).toStrictEqual([])
    })

    test('handles an array containing different data types', () => {
      expect(
        slice([1, 'text', false, null, undefined], 1, 5)
      ).toStrictEqual(['text', false, null, undefined])
    })
  })

  describe('Start index boundaries', () => {
    test.each([
      ['below zero', -1, [4]],
      ['equal to zero', 0, [1, 2, 3, 4]],
      ['above zero', 1, [2, 3, 4]],
      ['below array length', 3, [4]],
      ['equal to array length', 4, []],
      ['above array length', 5, []],
      ['below negative array length', -5, [1, 2, 3, 4]],
      ['equal to negative array length', -4, [1, 2, 3, 4]],
      ['above negative array length', -3, [2, 3, 4]]
    ])('handles start %s (%i)', (_, start, expected) => {
      expect(slice(array, start)).toStrictEqual(expected)
    })
  })

  describe('End index boundaries', () => {
    test.each([
      ['below zero', -1, [1, 2, 3]],
      ['equal to zero', 0, []],
      ['above zero', 1, [1]],
      ['below array length', 3, [1, 2, 3]],
      ['equal to array length', 4, [1, 2, 3, 4]],
      ['below negative array length', -5, []],
      ['equal to negative array length', -4, []],
      ['above negative array length', -3, [1]]
    ])('handles end %s (%i)', (_, end, expected) => {
      expect(slice(array, 0, end)).toStrictEqual(expected)
    })
  })

  describe('Relationship between start and end', () => {
    test('returns an empty array when start is greater than end', () => {
      expect(slice(array, 2, 1)).toStrictEqual([])
    })

    test('returns an empty array when start equals end', () => {
      expect(slice(array, 2, 2)).toStrictEqual([])
    })

    test('returns one element when end is one greater than start', () => {
      expect(slice(array, 2, 3)).toStrictEqual([3])
    })

    test('returns multiple elements when start is less than end', () => {
      expect(slice(array, 1, 4)).toStrictEqual([2, 3, 4])
    })

    test('returns an empty array when both indices are zero', () => {
      expect(slice(array, 0, 0)).toStrictEqual([])
    })

    test('returns an empty array when both indices equal array length', () => {
      expect(slice(array, 4, 4)).toStrictEqual([])
    })
  })

  describe('Negative index combinations', () => {
    test('handles a negative start and a positive end', () => {
      expect(slice(array, -3, 3)).toStrictEqual([2, 3])
    })

    test('handles a positive start and a negative end', () => {
      expect(slice(array, 1, -1)).toStrictEqual([2, 3])
    })

    test('handles two negative indices', () => {
      expect(slice(array, -3, -1)).toStrictEqual([2, 3])
    })

    test('handles equal negative indices', () => {
      expect(slice(array, -2, -2)).toStrictEqual([])
    })

    test('handles reversed negative indices', () => {
      expect(slice(array, -1, -3)).toStrictEqual([])
    })

    test('handles a negative start beyond the array boundary', () => {
      expect(slice(array, -5, 2)).toStrictEqual([1, 2])
    })

    test('handles a negative end beyond the array boundary', () => {
      expect(slice(array, 1, -5)).toStrictEqual([])
    })

    test('handles both negative indices beyond the array boundary', () => {
      expect(slice(array, -6, -5)).toStrictEqual([])
    })
  })

  describe('Dense array behavior', () => {
    test('converts holes in a sparse array to undefined elements', () => {
      const sparse = new Array(4)
      sparse[0] = 1
      sparse[2] = 3

      const result = slice(sparse)

      expect(result).toStrictEqual([1, undefined, 3, undefined])
    })

    test('returns a dense slice from a partially sparse array', () => {
      const sparse = new Array(4)
      sparse[0] = 1
      sparse[2] = 3

      expect(slice(sparse, 1, 3)).toStrictEqual([undefined, 3])
    })

    test('returns a dense array from an array containing only holes', () => {
      expect(slice(new Array(3))).toStrictEqual([
        undefined,
        undefined,
        undefined
      ])
    })

    test('preserves explicit undefined elements', () => {
      expect(slice([1, undefined, 3])).toStrictEqual([
        1,
        undefined,
        3
      ])
    })
  })

  describe('Array copying behavior', () => {
    test('returns a new array rather than the original array', () => {
      const input = [1, 2, 3, 4]
      const result = slice(input)

      expect(result).toStrictEqual(input)
      expect(result).not.toBe(input)
    })

    test('does not modify the original array', () => {
      const input = [1, 2, 3, 4]

      slice(input, 1, 3)

      expect(input).toStrictEqual([1, 2, 3, 4])
    })

    test('modifying the result does not modify the original array', () => {
      const input = [1, 2, 3, 4]
      const result = slice(input, 1, 3)

      result[0] = 99

      expect(input).toStrictEqual([1, 2, 3, 4])
    })

    // Assumption: slicing produces a shallow copy.
    test('preserves references to objects contained in the array', () => {
      const object = { value: 1 }

      expect(slice([object])[0]).toBe(object)
    })
  })

  describe('Out-of-range indices (implementation-specific behavior)', () => {
    // Assumption: end is not clamped to array.length.
    // Positions beyond the original array contain undefined.

    test('handles an end index one greater than the array length', () => {
      expect(slice(array, 0, 5)).toStrictEqual([
        1, 2, 3, 4, undefined
      ])
    })

    test('handles an end index several positions beyond the array length', () => {
      expect(slice(array, 2, 6)).toStrictEqual([
        3, 4, undefined, undefined
      ])
    })

    test('handles a start at the array length with a greater end', () => {
      expect(slice(array, 4, 5)).toStrictEqual([undefined])
    })

    test('handles both indices beyond the array length', () => {
      expect(slice(array, 5, 7)).toStrictEqual([
        undefined, undefined
      ])
    })

    test('handles reversed indices beyond the array length', () => {
      expect(slice(array, 6, 5)).toStrictEqual([])
    })
  })

  describe('Invalid array inputs (implementation-specific behavior)', () => {
    // Assumption: nullish inputs and values without a usable length
    // return an empty array instead of throwing an exception.

    test('handles a missing array argument', () => {
      expect(slice()).toStrictEqual([])
    })

    test.each([
      ['null', null],
      ['undefined', undefined],
      ['number', 42],
      ['boolean', true],
      ['plain object', {}],
      ['empty string', '']
    ])('handles an invalid array input: %s', (_, input) => {
      expect(slice(input)).toStrictEqual([])
    })

    // Assumption: non-array inputs with a length property
    // can be processed using indexed property access.

    test('handles a non-empty string as an array-like input', () => {
      expect(slice('abcd', 1, 3)).toStrictEqual(['b', 'c'])
    })

    test('handles an array-like object', () => {
      const input = {
        0: 'a',
        1: 'b',
        2: 'c',
        length: 3
      }

      expect(slice(input, 1, 3)).toStrictEqual(['b', 'c'])
    })

    test('handles an array-like object with missing elements', () => {
      const input = {
        0: 'a',
        2: 'c',
        length: 3
      }

      expect(slice(input)).toStrictEqual(['a', undefined, 'c'])
    })
  })

  describe('Invalid index inputs (implementation-specific behavior)', () => {
    // Assumption: invalid index types follow the implementation's
    // JavaScript coercion rules because validation is not specified.

    test('treats a null start as zero', () => {
      expect(slice(array, null, 2)).toStrictEqual([1, 2])
    })

    test('treats a null end as zero rather than the default length', () => {
      expect(slice(array, 0, null)).toStrictEqual([])
    })

    test('handles both indices being null', () => {
      expect(slice(array, null, null)).toStrictEqual([])
    })

    test('handles NaN as the start index', () => {
      expect(slice(array, NaN, 3)).toStrictEqual([])
    })

    test('handles NaN as the end index', () => {
      expect(slice(array, 0, NaN)).toStrictEqual([])
    })

    test('handles positive infinity as the start index', () => {
      expect(slice(array, Infinity)).toStrictEqual([])
    })

    test('handles negative infinity as the start index', () => {
      expect(slice(array, -Infinity)).toStrictEqual([1, 2, 3, 4])
    })

    test('handles positive infinity as the end index', () => {
      expect(slice(array, 0, Infinity)).toStrictEqual([])
    })

    test('handles negative infinity as the end index', () => {
      expect(slice(array, 0, -Infinity)).toStrictEqual([])
    })

    test('handles a numeric string as the start index', () => {
      expect(slice(array, '1', 3)).toStrictEqual([2, 3])
    })

    test('handles a numeric string as the end index', () => {
      expect(slice(array, 1, '3')).toStrictEqual([2, 3])
    })

    test('handles a non-numeric string as the start index', () => {
      expect(slice(array, 'invalid', 3)).toStrictEqual([])
    })

    test('handles a non-numeric string as the end index', () => {
      expect(slice(array, 0, 'invalid')).toStrictEqual([])
    })

    test('handles boolean indices through numeric coercion', () => {
      expect(slice(array, false, true)).toStrictEqual([1])
    })

    // Assumption: fractional indices follow the unsigned integer
    // conversions rather than standard Array.prototype.slice behavior.

    test('handles a fractional start index', () => {
      expect(slice(array, 1.5, 4)).toStrictEqual([2, 3])
    })

    test('handles a fractional end index', () => {
      expect(slice(array, 0, 2.5)).toStrictEqual([1, 2])
    })

    test('handles two fractional indices', () => {
      expect(slice(array, 1.8, 3.2)).toStrictEqual([2])
    })

    test('handles a negative fractional start index', () => {
      expect(slice(array, -1.5)).toStrictEqual([3])
    })

    test('throws TypeError for a Symbol start index', () => {
      expect(() => slice(array, Symbol('start'), 3))
        .toThrow(TypeError)
    })

    test('throws TypeError for a Symbol end index', () => {
      expect(() => slice(array, 0, Symbol('end')))
        .toThrow(TypeError)
    })

    test('returns an empty array before processing invalid indices', () => {
      expect(slice([], Symbol('start'), Symbol('end')))
        .toStrictEqual([])
    })
  })
})