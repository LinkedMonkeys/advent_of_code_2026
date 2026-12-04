const fs = require('fs');

let map = fs.readFileSync(0, 'utf8').split('\n');

let count = 0;
for (let r1=0; r1<map.length; r1++) {
    for (let c1=0; c1<map[r1].length; c1++) {
        if (map[r1][c1] == '#') {
            for (let c2=c1+1; c2<map[r1].length; c2++) {
                if (map[r1][c2] == '#') {
                    const dist = c2 - c1;
                    r2 = r1 + dist;
                    if (r2 < map.length && map[r2][c1] == '#' && map[r2][c2] == '#') {
                        console.log(`${r1} ${c1} ${r2} ${c2}`);            
                        count++;
                    }
                }
            }
        }
    } 
}

console.log(count);

// Counts the number of rows that have a tree (#) in col c1 and c2.  The rows must be after r1.
function count_matching_rows(r1, c1, c2) {
    let count = 0
    for (r2=r1+1; r2<map.length; r2++) {
        if (map[r2][c1] == '#' && map[r2][c2] == '#') {
            console.log(`${r1} ${c1} ${r2} ${c2}`);
            count++;
        }
    }
    
    return count;
}