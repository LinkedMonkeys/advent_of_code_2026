const fs = require('fs');

const input = fs.readFileSync(0, 'utf8');

const frequencies = {};

for (const line of input.split('\n')) {
    const number = parseInt(line.trim());
    frequencies[number] = (frequencies[number] ?? 0) + 1;
}

entries = Object.entries(frequencies);
entries.sort((x, y) => y[1]  - x[1] + (y[0]-x[0])/1000); // Hacky!

console.log(entries[0][0] * entries[1][0] * entries[2][0]);