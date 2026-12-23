import fs from "node:fs";

import {
    toGole,
    toGolePUA,
    golePairs,
    goleCount,
    fromGole
} from "@gole-number-system/gole-core";

const numbers = [
    "0",
    "123",
    "1234",
    "123456",
    "440.0",
    "962.9",
    "984.72",
    "0.3612",
    "2687719053785000.0"
];

const results = numbers.map(value => {
    const gole = toGole(value);

    return {
        original: value,
        gole: gole,
        pairs: golePairs(value),
        glyph_count: goleCount(value),
        pua: toGolePUA(value),
        round_trip: fromGole(gole)
    };
});

fs.writeFileSync(
    "gole_test_vectors.json",
    JSON.stringify(results, null, 2)
);

console.log("Test vectors saved successfully!");
console.log("Total test cases:", results.length);
