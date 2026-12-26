/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let lights = new Array(101).fill(false);

    for (let bulb of bulbs) {
        lights[bulb] = !lights[bulb];
    }

    let result = [];

    for (let i = 1; i <= 100; i++) {
        if (lights[i]) {
            result.push(i);
        }
    }

    return result;
};