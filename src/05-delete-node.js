/**
 * Deletes a node from a singly linked list without access to its head.
 * The previous node is unreachable, so the given node takes over the value
 * of the next node and then unlinks that next node.
 * Time O(1), extra space O(1).
 *
 * @param {ListNode} node a node of the list that is not the tail
 * @return {void}
 */
function deleteNode(node) {
  node.val = node.next.val;
  node.next = node.next.next;
}

module.exports = deleteNode;
