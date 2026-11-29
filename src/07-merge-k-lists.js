const mergeTwoLists = require('./01-merge-two-lists');

/**
 * Merges k sorted linked lists by merging them in pairs until one remains.
 * Time O(N log k) for N nodes in total, extra space O(k).
 *
 * @param {Array<ListNode|null>} lists
 * @return {ListNode|null} head of the merged sorted list
 */
function mergeKLists(lists) {
  if (lists.length === 0) {
    return null;
  }

  let current = lists;

  while (current.length > 1) {
    const merged = [];

    for (let index = 0; index < current.length; index += 2) {
      merged.push(mergeTwoLists(current[index], current[index + 1] ?? null));
    }

    current = merged;
  }

  return current[0];
}

module.exports = mergeKLists;
