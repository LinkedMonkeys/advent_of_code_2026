// Advent of Code 2026 Day 04, part a

const fs = require('fs');

let barcode = fs.readFileSync(0, 'utf8').split('\n').join(''); // Ugh!  Windows newline is \r\n.
// let barcode = fs.readFileSync(0, 'utf8').split('\r\n').join(''); // Ugh!  Windows newline is \r\n.
let chars = 'roygbv'; // List of all legal characters.

console.log(`Barcode: ${barcode}`);

// console.log(is_candidate_instruction('rro???g?g?????r?', barcode))

for (let i=1; i<barcode.length+1; i++) {
    // console.log(i);
    const instructions = barcode.slice(0, i);
    if (fill_and_check(instructions, barcode)) {
        console.log(`${i} for barcode ${barcode}. \n`);
        break;
    }
}

// This function takes a potential instruction and a barcode.  It will try all possible combinations of letters filling in for the ? characters and see if any are valid for generating the barcode.
function fill_and_check(instruction, barcode) {
    // console.log(`Checking ${instruction} (${instruction.length}), ${barcode}`);
    if (!instruction.includes('?')) {
        return is_candidate_instruction(instruction, barcode)
    } else if (!is_candidate_instruction(instruction, barcode)) {
        return false;
    } else {
        // Hacky!
        return fill_and_check(instruction.replace('?', 'r'), barcode) || fill_and_check(instruction.replace('?', 'o'), barcode) || fill_and_check(instruction.replace('?', 'y'), barcode) ||
        fill_and_check(instruction.replace('?', 'g'), barcode) || fill_and_check(instruction.replace('?', 'b'), barcode) || fill_and_check(instruction.replace('?', 'v'), barcode);
    }
}

// This function will confirm/deny that if the instruction is repeated, it can generate the barcode.
// Modified from part a to check to see if instruction is a "candidate" for the barcode.
// If something is not a candidate, then there is no need to check all the combinations of letters for the ? characters.
// If something is a candidate and has no ? characters, then it is a valid instruction for the barcode.
function is_candidate_instruction(instruction, barcode) {
    // console.log(`Checking ${instruction}, ${barcode}`);
    for (let i=0; i<barcode.length; i++) {
        // console.log(`${barcode[i]}  ${instruction[i%instruction.length]}`);
        if (!(barcode[i] == '?' || instruction[i%instruction.length] == '?' || instruction[i%instruction.length] == barcode[i]) ) {
            
            // console.log(i);
            return false;
        }
    }
    // console.log(instruction);
    return true;
}
