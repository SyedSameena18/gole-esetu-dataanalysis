import { toGole, fromGole, goleCount } from "@gole-number-system/gole-core";

const numbers = [1234, 5678, 123456];

for (const num of numbers) {
    const converted = toGole(num);

    console.log("Original:", num);
    console.log("Gole:", converted);
    console.log("Gole count:", goleCount(converted));
    console.log("Back to number:", fromGole(converted));
    console.log("--------------------");
}
