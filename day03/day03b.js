const fs = require('fs');

let map = fs.readFileSync(0, 'utf8').split('\n');

let count = 0;
for (let r1=0; r1<map.length; r1++) {
    for (let c1=0; c1<map[r1].length; c1++) {
        if (map[r1][c1] == '#') {  // Now that we have found a tree at (r1, c1).
            // Search below and to the right to find r2, c2.
            for (let r2=r1; r2<map.length; r2++) {
                for (let c2=c1+1; c2<map[r2].length; c2++) {
                    if (map[r2][c2] == '#') {
                        rdist = r2-r1;
                        cdist = c2-c1;

                        if (check_map(r2+cdist, c2-rdist) && check_map(r1+cdist, c1-rdist)) {
                            count++;
                        }
                    }
                }
            }
        }
    }
}

console.log(count);

function check_map(r, c) {
    if (r>=0 && r<map.length &&  c>=0 && c<map[r].length) {
        return map[r][c] == '#';
    } else {
        return false;
    }
}