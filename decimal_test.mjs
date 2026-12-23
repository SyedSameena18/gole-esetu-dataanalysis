import {
    toGole,
    toGolePUA,
    golePairs,
    goleCount,
    fromGole
} from "@gole-number-system/gole-core";

const values = [
    "440.0",
    "962.9",
    "984.72",
    "0.3612",
    "2687719053785000.0"
];

for (const value of values) {
    const converted = toGole(value);
    const pua = toGolePUA(value);

    console.log("\nOriginal:", value);
    console.log("Gole:", converted);
    console.log("Pairs:", JSON.stringify(golePairs(value)));
    console.log("Glyph count:", goleCount(value));
    console.log("PUA:", pua);
    console.log("Back conversion:", fromGole(converted));
}
