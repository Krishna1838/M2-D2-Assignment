// let age: number = "twenty"
// Error: String is not assignable to number

// let name: string = 100
// Error: Number is not assignable to string

function add(a: number, b: number): number {
    return a + b
}

// add("10", 20)
// Error: String is not assignable to number

console.log(add(10, 20))