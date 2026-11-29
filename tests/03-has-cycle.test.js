const hasCycle = require('../src/03-has-cycle');
const { fromArray, toNodes } = require('../src/utils/list-node');

// Connects the tail to the node at index `pos`; -1 means no cycle.
function buildList(values, pos) {
  const head = fromArray(values);

  if (pos !== -1) {
    const nodes = toNodes(head);

    nodes[nodes.length - 1].next = nodes[pos];
  }

  return head;
}

describe('hasCycle', () => {
  test('finds the cycle from the first example', () => {
    expect(hasCycle(buildList([3, 2, 0, -4], 1))).toBe(true);
  });

  test('finds the cycle from the second example', () => {
    expect(hasCycle(buildList([1, 2], 0))).toBe(true);
  });

  test('returns false for the third example', () => {
    expect(hasCycle(buildList([1], -1))).toBe(false);
  });

  test('returns false for an empty list', () => {
    expect(hasCycle(null)).toBe(false);
  });

  test('finds a node that points to itself', () => {
    expect(hasCycle(buildList([1], 0))).toBe(true);
  });

  test('does not treat repeated values as a cycle', () => {
    expect(hasCycle(buildList([1, 1, 1, 1], -1))).toBe(false);
  });

  test('handles a list of the maximum length', () => {
    const values = Array.from({ length: 10000 }, (_, index) => index);

    expect(hasCycle(buildList(values, -1))).toBe(false);
    expect(hasCycle(buildList(values, 5000))).toBe(true);
  });
});
