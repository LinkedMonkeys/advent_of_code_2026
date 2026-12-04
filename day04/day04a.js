// Advent of Code 2026 Day 04, part a

const fs = require('fs');

let input = fs.readFileSync(0, 'utf8').split('\n');
let chars = 'roygbv'; // List of all legal characters.

// console.log(check_instruction('r', 'rgbrgbrgbr'));
// console.log(check_instruction('rg', 'rgbrgbrgbr'));
// console.log(check_instruction('rgb', 'rgbrgbrgbr'));
// console.log(check_instruction('zr', '?rv'));
// console.log(check_instruction('vr', '?rv'));
// console.log(check_instruction('zr', '?rv'));
// console.log(check_instruction('y', 'ygr'));
// console.log(check_instruction('yg', 'ygr'));
// console.log(check_instruction('ygr', 'ygr'));

let sum = 0;
let count = 0;

for (barcode of input) {
    count++;
    barcode = barcode.trim(); // Ugh.  Newlines!
    console.log(`${count} ${barcode}`);

    // Check prefix substrings until one works.
    for (let i=1; i<barcode.length+1; i++) {
        if (fill_and_check(barcode.slice(0, i), barcode)) {
            console.log(`${i} for barcode ${barcode}. sum was ${sum}, now ${sum+i}\n`);
            sum += i;
            break;
        }
    }
}

console.log(count + " " + sum);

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