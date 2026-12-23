/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    let ans = 0;
    let len = s.length;
    let map = Array(26).fill(-1);

    for(let i = 0; i < len; i++) {
        let index = s[i].charCodeAt(0) - 97;
        ans += (i - map[index]) * (len - i);
        map[index] = i;
    }

    return ans;
};