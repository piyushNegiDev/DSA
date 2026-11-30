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
var sortList = function(head) {

    var findMiddle = function(head) {
        let slow = head;
        let fast = head;

        while(fast.next !== null && fast.next.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        return slow;
    };

    var merge = function(l1, l2) {
        if(l1 === null) return l2;
        if(l2 === null) return l1;
        if(l1.val > l2.val) {
            let temp = l1;
            l1 = l2;
            l2 = temp;
        }
        let res = l1;
        while(l1 && l2) {
            let tmp = null;
            while(l1 && l1.val <= l2.val) {
                tmp = l1;
                l1 = l1.next;
            }
            tmp.next = l2;

            let temp = l1;
            l1 = l2;
            l2 = temp;
        }
        return res;
    };
    
    var mergeSort = function(head) {
        if(!head || !head.next) return head;

        let middle = findMiddle(head);
        let leftHead = head;
        let rightHead = middle.next;
        middle.next = null;

        leftHead = mergeSort(leftHead);
        rightHead = mergeSort(rightHead);
        
        return merge(leftHead, rightHead);
    }

    return mergeSort(head);
};