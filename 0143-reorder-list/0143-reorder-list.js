/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
    if(!head.next || !head.next.next) return head;

    let slow = head;
    let fast = head;

    while(fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    let secondHead = slow.next;
    slow.next = null
    let current = secondHead;
    let prev = null;

    
    while(current) {
        let next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }

    let first = head;
    let second = prev;

    while(second) {
        let firstNext = first.next;
        let secondNext = second.next;

        first.next = second;
        second.next = firstNext;

        first = firstNext;
        second = secondNext;
    }

    return head;
};