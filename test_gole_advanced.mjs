import {
    toGole,
    golePairs,
    goleCount,
    fromGole,
    toGolePUA
} from "@gole-number-system/gole-core";

const numbers = ["123", "1234", "12.5", "123456", "0"];

for (const num of numbers) {
    const converted = toGole(num);

    console.log("\nOriginal:", num);
    console.log("Gole formatted:", converted);
    console.log("Gole pairs:", JSON.stringify(golePairs(num)));
    console.log("Glyph count:", goleCount(num));
    console.log("PUA output:", toGolePUA(num));
    console.log("Converted back:", fromGole(converted));
}
