/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function (head) {
  let slow = head;
  let fast = head;

  var reverse = function (secondHead) {
    let current = secondHead;
    let prev = null;

    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    return prev;
  };

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let secondHead = reverse(slow.next);
  let first = head;
  let second = secondHead;

  while (second) {
    if (first.val !== second.val) {
      reverse(secondHead);
      return false;
    }

    first = first.next;
    second = second.next;
  }

  reverse(secondHead);
  return true;
};