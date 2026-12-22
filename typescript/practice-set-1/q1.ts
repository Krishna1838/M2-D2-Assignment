function largest(nums: number[]): number | undefined {
    if (nums.length === 0) {
        return undefined
    }

    return Math.max(...nums)
}

console.log(largest([10, 50, 30, 80]))
console.log(largest([]))