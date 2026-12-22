const students = [
    { name: "Ravi", marks: 72 },
    { name: "Sara", marks: 35 },
    { name: "John", marks: 90 }
];

function getGrade(marks) {
    if (marks >= 90) {
        return "A";
    } else if (marks >= 70) {
        return "B";
    } else if (marks >= 40) {
        return "C";
    } else {
        return "F";
    }
}

const gradedStudents = students.map(student => ({
    ...student,
    grade: getGrade(student.marks)
}));

console.log("Original List:", students);
console.log("Graded List:", gradedStudents);