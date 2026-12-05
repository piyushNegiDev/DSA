/**
 * @param {number[]} arr
 * @return {number}
 */
var findSpecialInteger = function(nums) {
    let n = nums.length;
    let map = new Map();

    for(let i = 0; i < n; i++) {
        map.set(nums[i], (map.get(nums[i]) || 0) + 1);
        if(map.get(nums[i]) > (n * 0.25)) return nums[i];
    }
};