/**
 * Reorders L0 → L1 → … → Ln into L0 → Ln → L1 → Ln-1 → … in place.
 * Only the links between nodes change, values stay untouched.
 * Time O(n), extra space O(1).
 *
 * @param {ListNode|null} head
 * @return {void}
 */
function reorderList(head) {
  if (head === null || head.next === null) {
    return;
  }

  // 1. Find the last node of the first half.
  let slow = head;
  let fast = head;

  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2. Cut the list and reverse the second half.
  let current = slow.next;
  let reversed = null;

  slow.next = null;

  while (current !== null) {
    const { next } = current;

    current.next = reversed;
    reversed = current;
    current = next;
  }

  // 3. Interleave the two halves.
  let first = head;
  let second = reversed;

  while (second !== null) {
    const firstNext = first.next;
    const secondNext = second.next;

    first.next = second;
    second.next = firstNext;
    first = firstNext;
    second = secondNext;
  }
}

module.exports = reorderList;
