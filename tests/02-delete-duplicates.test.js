const deleteDuplicates = require('../src/02-delete-duplicates');
const { fromArray, toArray } = require('../src/utils/list-node');

const dedupe = (values) => toArray(deleteDuplicates(fromArray(values)));

describe('deleteDuplicates', () => {
  test('solves the first example', () => {
    expect(dedupe([1, 1, 2])).toEqual([1, 2]);
  });

  test('solves the second example', () => {
    expect(dedupe([1, 1, 2, 3, 3])).toEqual([1, 2, 3]);
  });

  test('handles an empty list', () => {
    expect(dedupe([])).toEqual([]);
  });

  test('keeps a list without duplicates unchanged', () => {
    expect(dedupe([-100, 0, 100])).toEqual([-100, 0, 100]);
  });

  test('collapses a long run of equal values into one node', () => {
    expect(dedupe(Array(300).fill(7))).toEqual([7]);
  });
});
