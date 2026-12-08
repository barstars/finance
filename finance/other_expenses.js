class Expense {
	constructor(title) {
		this.value = "0";

		this.expense_title = document.createElement("label");
		this.expense_title.innerHTML = title;

		this.input = document.createElement("input");
		this.input.classList.add("my-input");
		this.input.type = "number";
		this.input.value = this.value.toString();
		this.input.addEventListener("input", (e) => {
			this.update(e.target.value);
		});

		this.container = document.createElement("p");
		this.container.classList.add("expense-item");
		this.container.appendChild(this.expense_title);
		this.container.appendChild(this.input);
	}

	update(value) {
		this.value = value;
		calculateProfit()
	}
	getContainer(){
		return this.container;
	}
	getValue(){
		return this.value;
	}
}

class ExpenseManager {
	constructor() {
		this.expenses = [];
	}
	add(title) {
		let other_expenses = document.getElementById("other-expenses");
		let button = document.createElement("button");
		button.innerHTML = "-";
		button.classList = "my-button";
		button.style.background = "red";
		button.addEventListener("click", (e) => {
			let parentDiv = e.target.closest(".expense-item");
			this.remove(parentDiv);
		});

		let expense = new Expense(title);
		expense.getContainer().appendChild(button);
		this.expenses.push(expense);
		other_expenses.appendChild(expense.getContainer());
	}
	remove(parent) {
		this.expenses = this.expenses.filter((expense) => expense.getContainer() !== parent);
		if (parent && parent.parentNode) {
			parent.parentNode.removeChild(parent);
		}
	}
	getExpenses(){
		return this.expenses;
	}
}

window.EXPENSES = new ExpenseManager();

function createNewExpense() {
	let title_element = document.getElementById("expense_title");
	window.EXPENSES.add(title_element.value);
	title_element.value = "";
 }