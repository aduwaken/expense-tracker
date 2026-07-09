let addExpenseBtn = document.querySelector("#addExpense");
let expenseName = document.querySelector("#expenseName");
let expenseAmount = document.querySelector("#expenseAmount");
let expenseCategory = document.querySelector("#expenseCategory");
let filterCategory = document.querySelector("#filterCategory");
let expenseList = document.querySelector("#expenseList");
let total = document.querySelector("#total");
let expenseCount = document.querySelector("#expenseCount");
let clearAllBtn = document.querySelector("#clearAll");

let totalAmount = 0;
let count = 0;
let limit = 100000;

addExpenseBtn.addEventListener("click", addExpense);
filterCategory.addEventListener("change", filterExpenses);
clearAllBtn.addEventListener("click", clearAllExpenses);

function addExpense() {
    if (expenseName.value === "" || expenseAmount.value === "" || Number(expenseAmount.value) <= 0) {
        alert("Please enter a valid expense.");
        return;
    }

    let expense = document.createElement("div");

    let name = document.createElement("p");
    name.textContent = "Name: " + expenseName.value;

    let amount = document.createElement("p");
    amount.textContent = "Amount: $" + expenseAmount.value;

    let category = document.createElement("p");
    category.textContent = "Category: " + expenseCategory.value;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    let savedAmount = Number(expenseAmount.value);

    expense.setAttribute("data-category", expenseCategory.value);
    expense.setAttribute("data-amount", savedAmount);

    deleteBtn.addEventListener("click", function() {
        expense.remove();
        totalAmount = totalAmount - savedAmount;
        count--;
        updateDisplay();
        filterExpenses();
        checkLimit();
    });

    expense.appendChild(name);
    expense.appendChild(amount);
    expense.appendChild(category);
    expense.appendChild(deleteBtn);
    expenseList.appendChild(expense);

    totalAmount = totalAmount + savedAmount;
    count++;
    updateDisplay();
    filterExpenses();
    checkLimit();

    expenseName.value = "";
    expenseAmount.value = "";
    expenseCategory.selectedIndex = 0;
}

function updateDisplay() {
    expenseCount.textContent = count + " Expenses";
}

function filterExpenses() {
    let expenses = expenseList.children;
    let i = 0;
    let filteredTotal = 0;
    while (i < expenses.length) {
        if (filterCategory.value === "All") {
            expenses[i].style.display = "block";
        }
        else if (expenses[i].getAttribute("data-category") === filterCategory.value) {
            expenses[i].style.display = "block";
            filteredTotal = filteredTotal + Number(expenses[i].getAttribute("data-amount"));
        } else {
            expenses[i].style.display = "none";
        }
        i++;
    }

    if (filterCategory.value === "All") {
        total.textContent = "$" + totalAmount;
    } else {
        total.textContent = "$" + filteredTotal;
    }

    expenseCount.textContent = count + " Expenses";
}

function clearAllExpenses() {
    expenseList.innerHTML = "";
    totalAmount = 0;
    count = 0;
    total.textContent = "$0";
    updateDisplay();
    checkLimit();
}

function checkLimit() {
    if (totalAmount > limit) {
        total.style.color = "red";
    } else {
        total.style.color = "none";
    }
}