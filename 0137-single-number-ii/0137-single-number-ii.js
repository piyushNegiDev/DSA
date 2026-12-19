/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function(nums) {
    let bitCount = Array(32).fill(0);

    for(let i = 0; i < nums.length; i++) {
        let num = nums[i];
        for(let j = bitCount.length - 1; j >= 0; j--) {
            bitCount[j] += num & 1;
            num = num >>> 1;
        }        
    }

    for(let i = 0; i < bitCount.length; i++) {
        bitCount[i] %= 3;
    }

    let num = 0;
    let powerOfTwo = 0;

    for(let i = bitCount.length - 1; i >= 0; i--) {
        num |= bitCount[i] << powerOfTwo;
        powerOfTwo++;
    }

    return num;
};