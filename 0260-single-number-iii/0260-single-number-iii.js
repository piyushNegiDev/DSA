/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function(nums) {
    let xor = 0;

    for(let i = 0; i < nums.length; i++) xor ^= nums[i];

    let rightMost = (xor & xor - 1) ^ xor;
    let b1 = 0, b2 = 0;

    for(let i = 0; i < nums.length; i++) {
        if(nums[i] & rightMost) b1 ^= nums[i];
        else b2 ^= nums[i]; 
    }

    return [b1, b2];
};