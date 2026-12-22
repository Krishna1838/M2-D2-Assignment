interface Student {
    name: string
    marks: number
    email?: string
}

const students: Student[] = [
    { name: "Ravi", marks: 72 },
    { name: "Sara", marks: 35 },
    { name: "John", marks: 90 }
]

const topper = students.reduce((a, b) =>
    a.marks > b.marks ? a : b
)

console.log("Topper:", topper.name)
console.log("Marks:", topper.marks)