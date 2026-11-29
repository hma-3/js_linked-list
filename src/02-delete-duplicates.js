/**
 * Removes duplicate values from a sorted linked list.
 * Time O(n), extra space O(1).
 *
 * @param {ListNode|null} head
 * @return {ListNode|null} head of the list with unique values
 */
function deleteDuplicates(head) {
  let node = head;

  while (node !== null && node.next !== null) {
    if (node.next.val === node.val) {
      node.next = node.next.next;
    } else {
      node = node.next;
    }
  }

  return head;
}

module.exports = deleteDuplicates;
