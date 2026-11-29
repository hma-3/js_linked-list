const { ListNode } = require('./utils/list-node');

/**
 * Doubles a non-negative integer stored as a linked list of digits,
 * most significant digit first.
 * A digit receives a carry of 1 exactly when the next digit is 5 or greater,
 * so one forward pass is enough.
 * Time O(n), extra space O(1).
 *
 * @param {ListNode} head
 * @return {ListNode} head of the doubled number
 */
function doubleIt(head) {
  const result = head.val >= 5 ? new ListNode(0, head) : head;

  for (let node = result; node !== null; node = node.next) {
    const carry = node.next !== null && node.next.val >= 5 ? 1 : 0;

    node.val = ((node.val * 2) % 10) + carry;
  }

  return result;
}

module.exports = doubleIt;
