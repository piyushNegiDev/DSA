/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    s = s.split('');

    var shift = function(char, digit) {
        let code = char.charCodeAt(char) + Number(digit);

        return String.fromCharCode(code);
    }

    for(let i = 1; i < s.length; i += 2) {
        s[i] = shift(s[i - 1], s[i]);
    }

    return s.join('');
};