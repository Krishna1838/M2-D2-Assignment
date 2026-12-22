interface Student {
    name: string
    marks: number
    email?: string
}

function isStudent(value: unknown): value is Student {
    return typeof value === "object"
        && value !== null
        && "name" in value
        && typeof value.name === "string"
        && "marks" in value
        && typeof value.marks === "number"
        && (!("email" in value)
            || typeof value.email === "string")
}

const good: unknown = JSON.parse(
    '{"name":"Ravi","marks":85}'
)

const bad: unknown = JSON.parse(
    '{"name":"John","marks":"ninety"}'
)

console.log(isStudent(good))
console.log(isStudent(bad))