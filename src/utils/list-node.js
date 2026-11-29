class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

/**
 * Builds a linked list from an array.
 *
 * @param {number[]} values
 * @return {ListNode|null} head of the list, or null for an empty array
 */
function fromArray(values) {
  let head = null;

  for (let index = values.length - 1; index >= 0; index -= 1) {
    head = new ListNode(values[index], head);
  }

  return head;
}

/**
 * Returns the nodes of an acyclic linked list in order.
 *
 * @param {ListNode|null} head
 * @return {ListNode[]}
 */
function toNodes(head) {
  const nodes = [];

  for (let node = head; node !== null; node = node.next) {
    nodes.push(node);
  }

  return nodes;
}

/**
 * Collects the values of an acyclic linked list into an array.
 *
 * @param {ListNode|null} head
 * @return {number[]}
 */
function toArray(head) {
  return toNodes(head).map((node) => node.val);
}

module.exports = { ListNode, fromArray, toNodes, toArray };
