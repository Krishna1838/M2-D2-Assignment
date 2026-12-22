import { addExpense, deleteExpense, getExpenses, getTotal } from "./expense.js";

const form = document.querySelector("#expense-form");
const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const filter = document.querySelector("#filter");
const list = document.querySelector("#expense-list");
const total = document.querySelector("#total");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (description.value.trim() === "" || Number(amount.value) <= 0) {
        alert("Enter a valid description and amount");
        return;
    }

    addExpense(description.value.trim(), Number(amount.value), category.value);

    form.reset();
    displayExpenses();
});

function displayExpenses() {
    list.innerHTML = "";

    const expenses = getExpenses(filter.value);

    expenses.forEach(function(expense) {
        const li = document.createElement("li");

        li.textContent = expense.description + " - ₹" +
            expense.amount + " - " + expense.category + " ";

        const button = document.createElement("button");
        button.textContent = "Delete";

        button.addEventListener("click", function() {
            deleteExpense(expense.id);
            displayExpenses();
        });

        li.appendChild(button);
        list.appendChild(li);
    });

    total.textContent = getTotal().toFixed(2);
}

filter.addEventListener("change", displayExpenses);

displayExpenses();