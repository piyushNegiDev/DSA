/**
 * // Definition for a _Node.
 * function _Node(val,prev,next,child) {
 *    this.val = val;
 *    this.prev = prev;
 *    this.next = next;
 *    this.child = child;
 * };
 */

/**
 * @param {_Node} head
 * @return {_Node}
 */
var flatten = function(head) {
    if(!head) return head;

    let current = head;

    var helper = function(node) {
        let prev = null;
        let curr = node;

        while(curr) {
            prev = curr;
            let next = curr.next;

            if(curr.child) {
                let childHead = curr.child;
                curr.next = childHead;
                childHead.prev = curr;
                curr.child = null;

                let childLast = helper(childHead);

                if(!next) {
                    return childLast;
                } 

                childLast.next = next;
                next.prev = childLast;
            }
            
            curr = next;
        }

        return prev;
    }

    helper(current);

    return head;
};