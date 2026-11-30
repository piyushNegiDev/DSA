/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(l1, l2) {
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