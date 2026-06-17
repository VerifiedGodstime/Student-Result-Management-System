// Student Result Management System

// Array of student records
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 19,
        department: "Software Engineering",
        scores: [40, 45, 50]
    },
    {
        id: 3,
        name: "David",
        age: 21,
        department: "Information Technology",
        scores: [80, 75, 85]
    },
    {
        id: 4,
        name: "Sarah",
        age: 22,
        department: "Cyber Security",
        scores: [65, 70, 60]
    },
    {
        id: 5,
        name: "Michael",
        age: 20,
        department: "Computer Science",
        scores: [95, 90, 92]
    }
];

// Function to calculate average score
function calculateAverage(scores) {
    let total = 0;

    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }

    return total / scores.length;
}


// TASK 1 - Display all students

console.log("===== STUDENT RECORDS =====");

for (let i = 0; i < students.length; i++) {
    console.log(
        "ID: " + students[i].id +
        ", Name: " + students[i].name +
        ", Department: " + students[i].department
    );
}


// TASK 2 - Calculate average score

console.log("\n===== AVERAGE SCORES =====");

for (let i = 0; i < students.length; i++) {

    let average = calculateAverage(students[i].scores);

    console.log(
        students[i].name +
        " - Average Score: " +
        average.toFixed(2)
    );
}


// TASK 3 - Pass or Fail

console.log("\n===== PASS OR FAIL =====");

for (let i = 0; i < students.length; i++) {

    let average = calculateAverage(students[i].scores);

    if (average >= 50) {
        console.log(students[i].name + " - PASS");
    } else {
        console.log(students[i].name + " - FAIL");
    }
}


// TASK 4 - Find the best student

let bestStudent = students[0];
let highestAverage = calculateAverage(students[0].scores);

for (let i = 1; i < students.length; i++) {

    let average = calculateAverage(students[i].scores);

    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = students[i];
    }
}

console.log("\n===== BEST STUDENT =====");

console.log("Name: " + bestStudent.name);
console.log("Average Score: " + highestAverage.toFixed(2));