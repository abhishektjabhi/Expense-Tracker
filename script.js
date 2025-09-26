const form = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalEl = document.getElementById('total');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Display existing expenses
renderExpenses();

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const date = document.getElementById('date').value;
    const category = document.getElementById('category').value;

    const expense = {
        id: Date.now(),
        title,
        amount,
        date,
        category
    };

    expenses.push(expense);
    saveExpenses();
    renderExpenses();

    form.reset();
});

function renderExpenses() {
    expenseList.innerHTML = '';
    let total = 0;

    expenses.forEach(expense => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${expense.title} - ₹${expense.amount} (${expense.category}) 
            <button onclick="deleteExpense(${expense.id})">X</button>
        `;
        expenseList.appendChild(li);
        total += expense.amount;
    });

    totalEl.textContent = total;
}

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    saveExpenses();
    renderExpenses();
}

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}
