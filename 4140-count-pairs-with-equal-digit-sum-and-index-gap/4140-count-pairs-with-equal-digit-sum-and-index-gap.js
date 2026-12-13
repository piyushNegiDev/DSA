/**
 * @param {number[]} nums
 * @param {number} d
 * @return {number}
 */
var countPairs = function(nums, d) {
    let n = nums.length;
    let arr = Array.from({length : n}, () => 0);
    let ans = 0;
    let map = {};

    for(let i = 0; i < n; i++) {
        let num = nums[i];
        let sum = 0;

        while(num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }

        arr[i] = sum;
    }

    for(let j = d; j < n; j++) {
        let index = j - d;
        map[arr[index]] = (map[arr[index]] || 0) + 1;
        ans += map[arr[j]] || 0;
    }

    return ans;
};