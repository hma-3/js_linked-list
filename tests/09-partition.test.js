const partition = require('../src/09-partition');
const { fromArray, toArray } = require('../src/utils/list-node');

const split = (values, x) => toArray(partition(fromArray(values), x));

describe('partition', () => {
  test('solves the first example', () => {
    expect(split([1, 4, 3, 2, 5, 2], 3)).toEqual([1, 2, 2, 4, 3, 5]);
  });

  test('solves the second example', () => {
    expect(split([2, 1], 2)).toEqual([1, 2]);
  });

  test('handles an empty list', () => {
    expect(split([], 0)).toEqual([]);
  });

  test('keeps the order when every value is less than x', () => {
    expect(split([3, 1, 2], 200)).toEqual([3, 1, 2]);
  });

  test('keeps the order when no value is less than x', () => {
    expect(split([3, 1, 2], -200)).toEqual([3, 1, 2]);
  });

  test('terminates the list when the last node moves to the first part', () => {
    expect(split([5, 1], 3)).toEqual([1, 5]);
  });
});
