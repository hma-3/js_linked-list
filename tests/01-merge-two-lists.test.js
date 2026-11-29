const mergeTwoLists = require('../src/01-merge-two-lists');
const { fromArray, toArray, toNodes } = require('../src/utils/list-node');

const merge = (a, b) => toArray(mergeTwoLists(fromArray(a), fromArray(b)));

describe('mergeTwoLists', () => {
  test('merges the lists from the first example', () => {
    expect(merge([1, 2, 4], [1, 3, 4])).toEqual([1, 1, 2, 3, 4, 4]);
  });

  test('returns an empty list when both lists are empty', () => {
    expect(merge([], [])).toEqual([]);
  });

  test('returns the non-empty list when the other one is empty', () => {
    expect(merge([], [0])).toEqual([0]);
    expect(merge([0], [])).toEqual([0]);
  });

  test('handles lists whose value ranges do not overlap', () => {
    expect(merge([5, 6], [-100, 1])).toEqual([-100, 1, 5, 6]);
  });

  test('reuses the original nodes, taking from list1 first on ties', () => {
    const list1 = fromArray([1, 2, 4]);
    const list2 = fromArray([1, 3, 4]);
    const [a1, a2, a4] = toNodes(list1);
    const [b1, b3, b4] = toNodes(list2);

    const result = toNodes(mergeTwoLists(list1, list2));
    const expected = [a1, b1, a2, b3, a4, b4];

    expect(result).toHaveLength(expected.length);
    result.forEach((node, index) => expect(node).toBe(expected[index]));
  });
});
