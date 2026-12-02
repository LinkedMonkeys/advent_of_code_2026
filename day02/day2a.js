const fs = require('fs');

const input = fs.readFileSync(0, 'utf8').trim();

const color_sequence = 'roygbv';
let position = 0;
let distance = 0;

for (let i=0; i<input.length; i++) {
    const next_char = input[i];

    const next_stop = color_sequence.indexOf(next_char);

    if (next_stop > position) {
        distance += next_stop-position;
    } else { // Wrap around.
        distance += color_sequence.length - position + next_stop;
    }

    position = next_stop;
}

console.log(distance);