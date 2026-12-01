/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function(lists) {
    if(lists.length === 0) return null;
    if(lists.length === 1) return lists[0];

    var mergeTwoLists = function(l1, l2) {
        if(!l1) return l2;
        if(!l2) return l1;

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

    let head1 = lists[0];
    let head2 = lists[1];

    let res = mergeTwoLists(head1, head2);

    for(let i = 2; i < lists.length; i++) {
        res = mergeTwoLists(res, lists[i]);
    }

    return res;
};