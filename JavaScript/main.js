
console.log("================================");
console.log("   BAMBOO CI/CD TEST");
console.log("================================");

const name = "Kalix";
const runtime = "Node.js";

console.log(`Hello, ${name}!`);
console.log(`Runtime: ${runtime}`);
console.log("GitHub Checkout: SUCCESS");
console.log("JavaScript Execution: SUCCESS");

const numbers = [10, 20, 30, 40, 50];

const total = numbers.reduce((sum, number) => sum + number, 0);

console.log(`Numbers: ${numbers.join(", ")}`);
console.log(`Total: ${total}`);

console.log("================================");
console.log("   ALL TESTS COMPLETED");
console.log("================================");
