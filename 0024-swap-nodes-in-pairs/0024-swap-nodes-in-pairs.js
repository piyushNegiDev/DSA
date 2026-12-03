/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var swapPairs = function(head) {
    if(!head || !head.next) return head;

    let dummy = new ListNode(-1, null);
    let prev = dummy;

    let first = head;
    let second = head.next;

    while(second) {
        let next = second.next;
        prev.next = second;
        second.next = first;
        first.next = next;
        prev = first;

        first = first.next;
        second = first?.next;
    }

    return dummy.next;
};