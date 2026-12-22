const students = [
    { name: "Ravi", marks: 72 },
    { name: "Sara", marks: 35 },
    { name: "John", marks: 90 }
];

const total = students.reduce((sum, student) => sum + student.marks, 0);

const average = total / students.length;

console.log("Class Average:", average.toFixed(2));