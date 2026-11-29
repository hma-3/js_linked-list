const { ListNode } = require('./utils/list-node');

/**
 * Reverses the nodes of a linked list k at a time. A trailing group shorter
 * than k keeps its order. Only the links between nodes change.
 * Time O(n), extra space O(1).
 *
 * @param {ListNode|null} head
 * @param {number} k positive group size
 * @return {ListNode|null} head of the modified list
 */
function reverseKGroup(head, k) {
  const dummy = new ListNode(0, head);
  let groupPrev = dummy;

  while (true) {
    let groupEnd = groupPrev;

    for (let step = 0; step < k && groupEnd !== null; step += 1) {
      groupEnd = groupEnd.next;
    }

    if (groupEnd === null) {
      return dummy.next;
    }

    const groupStart = groupPrev.next;
    const nextGroup = groupEnd.next;
    let previous = nextGroup;
    let current = groupStart;

    while (current !== nextGroup) {
      const { next } = current;

      current.next = previous;
      previous = current;
      current = next;
    }

    groupPrev.next = groupEnd;
    groupPrev = groupStart;
  }
}

module.exports = reverseKGroup;
