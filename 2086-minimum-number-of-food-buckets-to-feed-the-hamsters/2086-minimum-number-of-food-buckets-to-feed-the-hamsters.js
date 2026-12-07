/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(s) {
    let food = 0;
    s = s.split('');

    for(let i = 0; i < s.length; i++) {
        if(s[i] !== 'H') continue;

        if(s[i - 1] === 'F') continue;
        else if(s[i + 1] === '.') {
            s[i + 1] = 'F'
            food++;
        } else if(s[i - 1] === '.') {
            s[i - 1] = 'F'
            food++;
        } else {
            return -1;
        }
    }

    return food;
};