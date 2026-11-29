const doubleIt = require('../src/06-double-it');
const { fromArray, toArray } = require('../src/utils/list-node');

const double = (digits) => toArray(doubleIt(fromArray(digits)));
const toDigits = (number) => [...String(number)].map(Number);

describe('doubleIt', () => {
  test('solves the first example', () => {
    expect(double([1, 8, 9])).toEqual([3, 7, 8]);
  });

  test('adds a new leading digit when needed', () => {
    expect(double([9, 9, 9])).toEqual([1, 9, 9, 8]);
  });

  test('doubles zero', () => {
    expect(double([0])).toEqual([0]);
  });

  test('doubles a single digit with a carry', () => {
    expect(double([5])).toEqual([1, 0]);
  });

  test('matches ordinary arithmetic for every number below 1000', () => {
    for (let number = 0; number < 1000; number += 1) {
      expect(double(toDigits(number))).toEqual(toDigits(number * 2));
    }
  });

  test('handles a number of the maximum length', () => {
    const digits = Array.from({ length: 10000 }, (_, index) => 9 - (index % 10));
    const expected = toDigits(BigInt(digits.join('')) * 2n);

    expect(double(digits)).toEqual(expected);
  });
});
