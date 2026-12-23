import fs from "node:fs";
import readline from "node:readline";

import {
    toGole,
    toGolePUA,
    goleCount
} from "@gole-number-system/gole-core";

const input = fs.createReadStream("unique_numbers.txt");

const output = fs.createWriteStream(
    "gole_converted.jsonl"
);

const errors = fs.createWriteStream(
    "gole_errors.txt"
);

const rl = readline.createInterface({
    input,
    crlfDelay: Infinity
});

let processed = 0;
let failed = 0;

for await (const value of rl) {
    if (!value.trim()) continue;

    try {
        const gole = toGole(value);
        const pua = toGolePUA(value);
        const glyphCount = goleCount(value);

        const result = {
            original: value,
            gole: gole,
            pua: pua,
            glyph_count: glyphCount
        };

        output.write(JSON.stringify(result) + "\n");
        processed++;

    } catch (error) {
        errors.write(value + ": " + error.message + "\n");
        failed++;
    }

    if (processed % 100000 === 0) {
        console.log("Processed:", processed);
    }
}

output.end();
errors.end();

console.log("\nConversion completed!");
console.log("Successfully converted:", processed);
console.log("Failed:", failed);
