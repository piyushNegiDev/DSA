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
    let current = head;

    while(current) {
        let temp = current;

        while(temp.next?.next) {
            temp = temp.next;
        }

        let currentNext = current.next;

        if(current !== temp) {
            let tempNext = temp.next;
            temp.next = null;
            current.next = tempNext;
            tempNext.next = currentNext;
        }

        current = currentNext;
    }

    return head;
};