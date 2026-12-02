/**
 * // Definition for a _Node.
 * function _Node(val, next, random) {
 *    this.val = val;
 *    this.next = next;
 *    this.random = random;
 * };
 */

/**
 * @param {_Node} head
 * @return {_Node}
 */
var copyRandomList = function(head) {
    if (!head) return null;

    let current = head;
    while(current) {
        let node = new _Node(current.val, current.next, null);
        current.next = node;
        current = current.next.next;
    }

    current = head;
    while(current) {
        current.next.random = current.random?.next || null;
        current = current.next.next;
    }

    let dummy = new _Node(-1, head.next, null);
    let res = dummy.next;
    current = head;
    while(current) {
        current.next = current.next?.next || null;
        res.next = res.next?.next || null;

        current = current.next;
        res = res.next;
    }

    return dummy.next;
};