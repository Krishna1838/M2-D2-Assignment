interface Member {
    id: number
    name: string
}
type Book = {
    id: number
    title: string
} & (
    | { status: "available", memberId?: never }
    | { status: "issued", memberId: number }
)
const books: Book[] = []
const members: Member[] = [
    { id: 1, name: "Ravi" },
    { id: 2, name: "Sara" }
]
function addBook(id: number, title: string): string {
    if (books.some(book => book.id === id)) {
        return "Error: Book ID already exists"
    }
    books.push({
        id,
        title,
        status: "available"
    })
    return "Book added successfully: " + title
}
console.log(addBook(101, "JavaScript"))
console.log(addBook(102, "TypeScript"))
console.log(addBook(101, "React"))
console.log(books)
function issueBook(bookId: number, memberId: number): string {
    const index = books.findIndex(book => book.id === bookId)

    if (index === -1) {
        return "Error: Book not found"
    }

    const member = members.find(m => m.id === memberId)

    if (!member) {
        return "Error: Member not found"
    }

    const book = books[index]

    if (book.status === "issued") {
        return "Error: Book already issued"
    }

    books[index] = {
        id: book.id,
        title: book.title,
        status: "issued",
        memberId
    }

    return book.title + " issued to " + member.name
}
console.log(issueBook(101, 1))
console.log(issueBook(101, 2))
console.log(issueBook(999, 1))
console.log(issueBook(102, 999))

console.log(books)

function returnBook(bookId: number): string {
    const index = books.findIndex(book => book.id === bookId)
    if (index === -1) {
        return "Error: Book not found"
    }
    const book = books[index]
    if (book.status === "available") {
        return "Error: Book is already available"
    }
    books[index] = {
        id: book.id,
        title: book.title,
        status: "available"
    }
    return book.title + " returned successfully"
}
console.log(returnBook(101))
console.log(returnBook(101))
console.log(returnBook(999))

console.log(books)
function searchBooks(title: string): Book[] {
    return books.filter(book =>
        book.title.toLowerCase().includes(title.toLowerCase())
    )
}
console.log("Search for Type:")
console.log(searchBooks("Type"))

console.log("Search for script:")
console.log(searchBooks("script"))

console.log("Search for Python:")
console.log(searchBooks("Python"))

function isBook(value: unknown): value is Book {
    if (
        typeof value !== "object"
        || value === null
        || !("id" in value)
        || typeof value.id !== "number"
        || !("title" in value)
        || typeof value.title !== "string"
        || !("status" in value)
    ) {
        return false
    }

    if (value.status === "available") {
        return !("memberId" in value)
    }

    if (value.status === "issued") {
        return "memberId" in value
            && typeof value.memberId === "number"
    }

    return false
}
function loadBooks(json: string): void {
    const data: unknown = JSON.parse(json)

    if (!Array.isArray(data)) {
        console.log("Error: Invalid book data")
        return
    }

    for (const item of data) {
        if (isBook(item)) {
            books.push(item)
            console.log("Book loaded:", item.title)
        } else {
            console.log("Invalid book rejected:", item)
        }
    }
}
const jsonData = `[
    {"id": 103, "title": "HTML", "status": "available"},
    {"id": "104", "title": "CSS", "status": "available"},
    {"id": 105, "title": "React", "status": "issued"}
]`

loadBooks(jsonData)

console.log("Final library:")
console.log(books)