/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function(n) {
    let ans = 0;

    while(n > 0) {
        ans += n & 1;
        n = n >> 1;
    } 

    return ans;
};