/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let sum = 0;
    let n = nums.length;
    let prefix = Array.from({length : n }, () => 0);

    for(let i = 0; i < n; i++) {
        sum += nums[i];
        prefix[i] = sum;
    }

    let min = Infinity;
    let minIndex = -1;

    for(let i = 0; i < n; i++) {
        let prefixAvg = Math.floor(prefix[i] / (i + 1));
        let suffixAvg = Math.floor((sum - prefix[i]) / (n - i - 1)) || 0;
        let avg = Math.abs(prefixAvg - suffixAvg);
        
        if(avg < min) {
            min = avg;
            minIndex = i;
        }
    }

    return minIndex;
};