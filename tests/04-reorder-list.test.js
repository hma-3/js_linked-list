const reorderList = require('../src/04-reorder-list');
const { fromArray, toArray, toNodes } = require('../src/utils/list-node');

function reorder(values) {
  const head = fromArray(values);

  reorderList(head);

  return toArray(head);
}

describe('reorderList', () => {
  test('reorders a list of even length', () => {
    expect(reorder([1, 2, 3, 4])).toEqual([1, 4, 2, 3]);
  });

  test('reorders a list of odd length', () => {
    expect(reorder([1, 2, 3, 4, 5])).toEqual([1, 5, 2, 4, 3]);
  });

  test('keeps lists of one or two nodes unchanged', () => {
    expect(reorder([1])).toEqual([1]);
    expect(reorder([1, 2])).toEqual([1, 2]);
  });

  test('moves the nodes themselves without changing their values', () => {
    const head = fromArray([1, 2, 3, 4]);
    const [first, second, third, fourth] = toNodes(head);

    reorderList(head);

    const result = toNodes(head);
    const expected = [first, fourth, second, third];

    expect(result).toHaveLength(expected.length);
    result.forEach((node, index) => expect(node).toBe(expected[index]));
    expect([first.val, second.val, third.val, fourth.val]).toEqual([1, 2, 3, 4]);
  });

  test('handles a list of the maximum length', () => {
    const length = 50000;
    const values = Array.from({ length }, (_, index) => index);
    // Even positions come from the start of the list, odd ones from the end.
    const expected = values.map((index) =>
      index % 2 === 0 ? index / 2 : length - (index + 1) / 2,
    );

    expect(reorder(values)).toEqual(expected);
  });
});
