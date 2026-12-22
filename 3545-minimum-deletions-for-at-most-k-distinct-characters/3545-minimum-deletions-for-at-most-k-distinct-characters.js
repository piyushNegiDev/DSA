/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    let map = Array(26).fill(0);
    let entries = 0;
    let ans = 0;

    for(let char of s) {
        let index = char.charCodeAt(0) - 'a'.charCodeAt(0);
        if(!map[index]) entries++;
        map[index]++;
    }

    if(entries <= k) return ans;

    map.sort((a, b) => a - b);

    for(let i = 0; i < map.length; i++) {
        if(map[i] !== 0) {
            ans += map[i];
            map[i] = 0;
            entries--;
        }

        if(entries <= k) break;
    }

    return ans;
};