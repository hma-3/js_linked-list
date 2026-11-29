const mergeKLists = require('../src/07-merge-k-lists');
const { fromArray, toArray } = require('../src/utils/list-node');

const merge = (arrays) => toArray(mergeKLists(arrays.map(fromArray)));

describe('mergeKLists', () => {
  test('solves the first example', () => {
    expect(
      merge([
        [1, 4, 5],
        [1, 3, 4],
        [2, 6],
      ]),
    ).toEqual([1, 1, 2, 3, 4, 4, 5, 6]);
  });

  test('returns an empty list when there are no lists', () => {
    expect(merge([])).toEqual([]);
  });

  test('returns an empty list when the only list is empty', () => {
    expect(merge([[]])).toEqual([]);
  });

  test('skips empty lists between non-empty ones', () => {
    expect(merge([[], [-10000, 10000], [], [0], []])).toEqual([-10000, 0, 10000]);
  });

  test('does not modify the input array', () => {
    const lists = [fromArray([2]), fromArray([1]), fromArray([3])];
    const copy = [...lists];

    mergeKLists(lists);

    expect(lists).toHaveLength(copy.length);
    lists.forEach((head, index) => expect(head).toBe(copy[index]));
  });

  test('handles the maximum number of lists', () => {
    const arrays = Array.from({ length: 10000 }, (_, index) => [10000 - index]);
    const expected = Array.from({ length: 10000 }, (_, index) => index + 1);

    expect(merge(arrays)).toEqual(expected);
  });
});
