
console.log("================================");
console.log("       BAMBOO CI/CD TEST");
console.log("================================");

// Simulate application data
const students = [
    { name: "Kalix", score: 90 },
    { name: "Alex", score: 85 },
    { name: "Daniel", score: 75 }
];

// Calculate average score
const totalScore = students.reduce(
    (total, student) => total + student.score, 0
);

const average = totalScore / students.length;

// Display results
console.log("\nStudent Results:");

students.forEach((student) => {
    console.log(`${student.name}: ${student.score}`);
});

console.log("\nAverage Score:", average);

// Basic validation
if (average >= 80) {
    console.log("RESULT: PASSED");
} else {
    console.log("RESULT: FAILED");
}

console.log("\nGitHub Push Trigger Test: SUCCESS");
console.log("================================");
