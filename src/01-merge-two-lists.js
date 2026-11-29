const { ListNode } = require('./utils/list-node');

/**
 * Merges two sorted linked lists by relinking their nodes.
 * Time O(n + m), extra space O(1).
 *
 * @param {ListNode|null} list1
 * @param {ListNode|null} list2
 * @return {ListNode|null} head of the merged sorted list
 */
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode();
  let tail = dummy;
  let first = list1;
  let second = list2;

  while (first !== null && second !== null) {
    if (first.val <= second.val) {
      tail.next = first;
      first = first.next;
    } else {
      tail.next = second;
      second = second.next;
    }

    tail = tail.next;
  }

  tail.next = first !== null ? first : second;

  return dummy.next;
}

module.exports = mergeTwoLists;
