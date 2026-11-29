const { ListNode } = require('./utils/list-node');

/**
 * Moves all nodes with values less than x before the nodes with values
 * greater than or equal to x, keeping the relative order inside both parts.
 * Time O(n), extra space O(1).
 *
 * @param {ListNode|null} head
 * @param {number} x
 * @return {ListNode|null} head of the partitioned list
 */
function partition(head, x) {
  const lessDummy = new ListNode();
  const restDummy = new ListNode();
  let lessTail = lessDummy;
  let restTail = restDummy;

  for (let node = head; node !== null; node = node.next) {
    if (node.val < x) {
      lessTail.next = node;
      lessTail = node;
    } else {
      restTail.next = node;
      restTail = node;
    }
  }

  // Without this the last node of the second part may still point back
  // into the list and create a cycle.
  restTail.next = null;
  lessTail.next = restDummy.next;

  return lessDummy.next;
}

module.exports = partition;
