type Payment =
    | { type: "cash" }
    | { type: "card", last4: string }
    | { type: "upi", upiId: string }

function describe(payment: Payment): string {
    if (payment.type === "cash") {
        return "Cash payment"
    } else if (payment.type === "card") {
        return "Card ending with " + payment.last4
    } else {
        return "UPI payment: " + payment.upiId
    }
}

console.log(describe({ type: "cash" }))
console.log(describe({ type: "card", last4: "1234" }))
console.log(describe({ type: "upi", upiId: "user@upi" }))