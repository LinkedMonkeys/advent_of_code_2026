const fs = require('fs');

let program = fs.readFileSync(0, 'utf8').trim();

const color_sequence = 'roygbv';
let position = 0;
let distance = 0;

while (program.length > 0) {
    const next_stop = find_move(position, program);  // The index of the color to move to.
    // console.log("removeing: " + color_sequence[next_stop]);

    program = program.replace(color_sequence[next_stop], ""); // Remove an instance of the character.

    // console.log("Moving to position " + next_stop + ".  Program now: " + program);

    distance += compute_distance(position, next_stop);
 
    position = next_stop;
}

console.log(distance);

// Finds the position (within the color_sequence) of the "best" character to choose from the program.
function find_move(position, program) {
    // console.log("Currently at stop "+ color_sequence[position]);
    var next_position = position;
    while (!program.includes(color_sequence[next_position])) {
        // console.log("next_position = " + next_position);
        next_position = (color_sequence.length + next_position - 1) % color_sequence.length;
    }

    return next_position;
}

function compute_distance(position, next_stop) {
   if (next_stop > position) {
        distance = next_stop - position;
    } else { // Wrap around.
        distance = color_sequence.length - position + next_stop;
    }

    return distance;
}