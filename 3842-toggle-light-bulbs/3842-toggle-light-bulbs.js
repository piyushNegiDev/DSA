/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let ans = Array(100).fill(0);

    for(let i = 0; i < bulbs.length; i++) {
        let index = bulbs[i] - 1;
        ans[index] ? ans[index] = 0 : ans[index] = bulbs[i];
    }  

    return ans.filter((e) => e !== 0);
};