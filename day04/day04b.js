// Advent of Code 2026 Day 04, part a

const fs = require('fs');

let barcode = fs.readFileSync(0, 'utf8').split('\r\n').join(''); // Ugh!  Windows newline is \r\n.
let chars = 'roygbv'; // List of all legal characters.

for (let i=1; i<barcode.length+1; i++) {
    console.log(i);
    if (fill_and_check(barcode.slice(0, i), barcode)) {
        console.log(`${i} for barcode ${barcode}. \n`);
        break;
    }
}

// This function takes a potential instruction and a barcode.  It will try all possible combinations of letters filling in for the ? characters and see if any are valid for generating the barcode.
function fill_and_check(instruction, barcode) {
    if (!instruction.includes('?')) {
        return check_instruction(instruction, barcode)
    } else {
        // Hacky!
        return fill_and_check(instruction.replace('?', 'r'), barcode) || fill_and_check(instruction.replace('?', 'o'), barcode) || fill_and_check(instruction.replace('?', 'y'), barcode) ||
        fill_and_check(instruction.replace('?', 'g'), barcode) || fill_and_check(instruction.replace('?', 'b'), barcode) || fill_and_check(instruction.replace('?', 'v'), barcode);
    }
}



// This function will confirm/deny that if the instruction is repeated, it can generate the barcode.
function check_instruction(instruction, barcode) {
    // console.log(`Checking ${instruction}, ${barcode}`);
    for (let i=0; i<barcode.length; i++) {
        if (!(barcode[i] == '?' || barcode[i] == instruction[i%instruction.length])) {
            // console.log(i);
            return false;
        }
    }
    console.log(instruction);
    return true;
}

