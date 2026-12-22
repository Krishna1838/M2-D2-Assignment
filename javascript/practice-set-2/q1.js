const students = [
    { name: "Ravi", marks: 72 },
    { name: "Sara", marks: 35 },
    { name: "John", marks: 90 }
];

const passed = students.filter(student => student.marks >= 40);

const names = passed.map(student => student.name);

console.log(names);