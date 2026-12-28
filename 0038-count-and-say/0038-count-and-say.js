/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function(n) {
    let str = "1";

    for (let i = 1; i < n; i++) {
        let result = "";
        let count = 1;

        for (let j = 0; j < str.length; j++) {
            if (str[j] === str[j + 1]) {
                count++;
            } else {
                result += count + str[j];
                count = 1;
            }
        }

        str = result;
    }

    return str;
};