const students = [
    { name: "Ravi", marks: 72 },
    { name: "Sara", marks: 35 },
    { name: "John", marks: 90 }
];

const sortedStudents = students.toSorted((a, b) => b.marks - a.marks);

console.log("Original List:", students);
console.log("Sorted List:", sortedStudents);