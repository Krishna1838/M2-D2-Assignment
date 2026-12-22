function groupBy<T>(
    items: T[],
    keyFunction: (item: T) => string
): Record<string, T[]> {
    const result: Record<string, T[]> = Object.create(null)

    for (const item of items) {
        const key = keyFunction(item)

        if (!result[key]) {
            result[key] = []
        }

        result[key].push(item)
    }

    return result
}

const students = [
    { name: "Ravi", department: "CSE" },
    { name: "Sara", department: "ECE" },
    { name: "John", department: "CSE" }
]

console.log(groupBy(students, s => s.department))