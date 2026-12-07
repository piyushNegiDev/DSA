/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(s) {
    let n = s.length;

    if(n === 1 && s[0] === 'H') return -1;
    if(n === 1 && s[0] === '.') return 0;

    if(s[0] === 'H' && s[1] === 'H') return -1;
    if(s[n - 1] === 'H' && s[n - 2] === 'H') return -1;

    for(let i = 1; i < n - 1; i++) {
        if(s[i - 1] === 'H' && s[i] === 'H' && s[i + 1] === 'H') return -1;
    }

    let food = 0;
    s = s.split('');

    if(s[0] === 'H') {
        s[1] = 'F';
        food++;
    }

    for(let i = 1; i < n - 1; i++) {
        if(s[i - 1] === 'H' && s[i] === 'H' && s[i + 1] === '.') {
            s[i + 1] = 'F';
            food++;
        }
        if(s[i - 1] === '.' && s[i] === 'H' && s[i + 1] === 'H') {
            s[i - 1] = 'F';
            food++;
        }
    }

    for(let i = 1; i < n - 1; i++) {
        if(s[i - 1] === '.' && s[i] === 'H' && s[i + 1] === '.') {
            s[i + 1] = 'F'
            food++;
        }
    }

    if(s[n - 1] === 'H' && s[n - 2] === '.') {
        s[n - 2] = 'F'
        food++;
    }

    return food;
};