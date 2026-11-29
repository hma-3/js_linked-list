const deleteNode = require('../src/05-delete-node');
const { fromArray, toArray, toNodes } = require('../src/utils/list-node');

// Builds the full list, deletes the node holding `value` and returns the list.
function removeValue(values, value) {
  const head = fromArray(values);
  const target = toNodes(head).find((node) => node.val === value);

  deleteNode(target);

  return toArray(head);
}

describe('deleteNode', () => {
  test('solves the first example', () => {
    expect(removeValue([4, 5, 1, 9], 5)).toEqual([4, 1, 9]);
  });

  test('solves the second example', () => {
    expect(removeValue([4, 5, 1, 9], 1)).toEqual([4, 5, 9]);
  });

  test('deletes the first node', () => {
    expect(removeValue([4, 5, 1, 9], 4)).toEqual([5, 1, 9]);
  });

  test('deletes a node from the shortest allowed list', () => {
    expect(removeValue([-1000, 1000], -1000)).toEqual([1000]);
  });
});
