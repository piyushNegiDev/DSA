/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var reverseKGroup = function(head, k) {
    if(k === 1 || !head.next) return head;

    let current = head;
    let start = head;
    let count = 0;

    var reverse = function(start) {
        let temp = start;
        let prev = null;

        while(temp) {
            let next = temp.next;
            temp.next = prev;
            prev = temp;
            temp = next;
        }

        return prev
    }

    let dummy = new ListNode(head, null);
    let prev = dummy;

    while(current) {
        count++;   
        let next = current.next;

        if(count === k) {
            current.next = null;

            let newHead = reverse(start);
            prev.next = newHead;
            prev = start;

            start = next;
            count = 0;
        } 

        current = next;
    }

    prev.next = start;

    return dummy.next;
};