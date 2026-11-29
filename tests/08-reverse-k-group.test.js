const reverseKGroup = require('../src/08-reverse-k-group');
const { fromArray, toArray, toNodes } = require('../src/utils/list-node');

const reverse = (values, k) => toArray(reverseKGroup(fromArray(values), k));

describe('reverseKGroup', () => {
  test('reverses pairs', () => {
    expect(reverse([1, 2, 3, 4, 5], 2)).toEqual([2, 1, 4, 3, 5]);
  });

  test('leaves the incomplete group as it is', () => {
    expect(reverse([1, 2, 3, 4, 5], 3)).toEqual([3, 2, 1, 4, 5]);
  });

  test('keeps the list unchanged when k is 1', () => {
    expect(reverse([1, 2, 3], 1)).toEqual([1, 2, 3]);
  });

  test('reverses the whole list when k equals its length', () => {
    expect(reverse([1, 2, 3, 4, 5], 5)).toEqual([5, 4, 3, 2, 1]);
  });

  test('moves the nodes themselves without changing their values', () => {
    const head = fromArray([1, 2, 3]);
    const [first, second, third] = toNodes(head);

    const result = toNodes(reverseKGroup(head, 2));
    const expected = [second, first, third];

    expect(result).toHaveLength(expected.length);
    result.forEach((node, index) => expect(node).toBe(expected[index]));
    expect([first.val, second.val, third.val]).toEqual([1, 2, 3]);
  });

  test('handles a list of the maximum length', () => {
    const values = Array.from({ length: 5000 }, (_, index) => index % 1001);

    expect(reverse(values, 5000)).toEqual([...values].reverse());
  });
});
