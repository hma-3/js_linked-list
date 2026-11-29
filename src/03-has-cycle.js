/**
 * Detects a cycle using Floyd's "tortoise and hare" algorithm.
 * Time O(n), extra space O(1).
 *
 * @param {ListNode|null} head
 * @return {boolean} true if some node can be reached again by following next
 */
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}

module.exports = hasCycle;
