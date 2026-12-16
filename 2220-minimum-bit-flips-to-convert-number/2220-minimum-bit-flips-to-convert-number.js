/**
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minBitFlips = function(start, goal) {    
    let ans = start ^ goal;
    let cnt = 0;

    while(ans) {
        ans = ans & (ans - 1);
        cnt++;
    }

    return cnt;
};