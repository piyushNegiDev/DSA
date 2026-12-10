/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let map = new Map();

    for(let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    for(let i = 0; i < operations.length; i++) {
        let prevValue = operations[i][0];

        if(map.has(prevValue)) {
            let index = map.get(prevValue);
            map.delete(prevValue);

            let newValue = operations[i][1];       
            map.set(newValue, index);

            nums[index] = newValue;
        }
    }

    return nums;
};