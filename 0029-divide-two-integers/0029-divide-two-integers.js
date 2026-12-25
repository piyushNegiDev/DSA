/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function(dividend, divisor) {
    if(dividend === divisor) return 1;

    let sign = true;
    if(dividend >= 0 && divisor < 0) sign = false;
    if(dividend < 0 && divisor > 0) sign = false;

    let n = Math.abs(dividend);
    let d = Math.abs(divisor);
    let ans = 0;

    while(n >= d) {
        let temp = d;
        let quotient = 1;

        while ((temp << 1) <= n && temp <= 1073741823) {
            temp = temp << 1;
            quotient = quotient << 1;
        }

        ans += quotient;
        n -= temp;
    }

    if(ans > 2147483647 && sign) return 2147483647;

    return sign ? ans : -ans;
};