/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function(nums) {
    nums.sort((a, b) => a - b);
    let ans = [];

    for(let i = 0; i < nums.length - 1; i += 2) {
        if(nums[i] !== nums[i + 1]) {
            ans.push(nums[i]);
            i -= 1;
        }
    }

    if(ans.length === 1) ans.push(nums[nums.length - 1]);

    return ans;
};