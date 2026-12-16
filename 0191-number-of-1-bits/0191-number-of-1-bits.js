/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function(n) {
    let cnt = 0;

    while(n) {
        n = n & (n - 1);
        cnt++;
    }

    return cnt;
};