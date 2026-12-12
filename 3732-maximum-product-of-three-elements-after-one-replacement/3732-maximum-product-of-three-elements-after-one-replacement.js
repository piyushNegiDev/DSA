/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let max1 = -Infinity;  
    let max2 = -Infinity;  

    for(let i = 0; i < nums.length; i++) {
        let test1 = max1 === -Infinity ? -Infinity : Math.abs(max1);
        let test2 = max2 === -Infinity ? -Infinity : Math.abs(max2);

        if(Math.abs(nums[i]) > test1) {
            max2 = max1;
            max1 = nums[i];
        } else if(Math.abs(nums[i]) > test2) {
            max2 = nums[i];
        }
    }

    return max1 * max2 > 0 ? max1 * max2 * 100000 : max1 * max2 * -100000;
};