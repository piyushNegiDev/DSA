/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 */
var Solution = function(head) {
    this.head = head;
    this.arr = [];  

    let len = 0;
    let current = head;

    while(current) {
        len++;
        this.arr.push(current.val);
        current = current.next;
    }

    this.len = len;
};

/**
 * @return {number}
 */
Solution.prototype.getRandom = function() {
    let random = Math.floor(Math.random() * this.len);
    return this.arr[random];

    // let len = 0;
    // let current = this.head;

    // while(current) {
    //     len++;
    //     if(len === random) return current.val;
    //     current = current.next;
    // }
};

/** 
 * Your Solution object will be instantiated and called as such:
 * var obj = new Solution(head)
 * var param_1 = obj.getRandom()
 */