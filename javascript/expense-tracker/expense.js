let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

export function addExpense(description, amount, category) {
    expenses.push({
        id: Date.now(),
        description,
        amount,
        category
    });

    saveExpenses();
}

export function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    saveExpenses();
}

export function getExpenses(category) {
    if (category === "All") {
        return expenses;
    }

    return expenses.filter(expense => expense.category === category);
}

export function getTotal() {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
}

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}