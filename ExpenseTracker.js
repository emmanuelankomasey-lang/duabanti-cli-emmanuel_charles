import { readFile, writeFile } from "node:fs/promises";

const DATA_FILE = "expenses.json";

async function load() {
    try {
        const data = JSON.parse(await readFile(DATA_FILE, "utf8"));

        if (!Array.isArray(data)) {
            throw new Error(`${DATA_FILE} should contain a list of expenses`);
        }

        return data;
    } catch (error) {
        if (error.code === "ENOENT") return [];
        if (error instanceof SyntaxError) {
            throw new Error(`${DATA_FILE} is not valid JSON - it may have been edited by hand`);
        }
        throw error;
    }
}

async function save(expenses) {
    await writeFile(DATA_FILE, JSON.stringify(expenses, null, 2), "utf8");
}

class ExpenseTracker {
    constructor() {
        this.expenses = [];
    }
    async init() {
        this.expenses = await load();
    }

    async addExpense(id, description, amount, category, date) {
        const expense = {id, description, amount, category, date};
        this.expenses.push(expense);
        await save(this.expenses);
        return expense;
    }
    list(category) {
        let list = this.expenses;
        if (category){
            const target = category.trim().toLowerCase();
            list = this.expenses.filter(
                (expense) => expense.category.toLowerCase() === target
            );
        } 
    if (list.length === 0){
            console.log (
            category 
            ?`No expenses found for category "${category}".`
            : "No expenses recorded yet."
        );
        return;   
    }
    list.forEach((expense, index) => {
        console.log(
            `${index + 1}. ${expense.description} - ${expense.amount} [${expense.category}]`
        );
    });
}

getTotal(category){
    let list = this.expenses;

    if (category){
        const target = category.trim().toLowerCase();
        list = this.expenses.filter(
            (expense) => expense.category.toLowerCase() === target
        );
    }

    if (list.length === 0){
        console.log (
            category 
            ?`No expenses found for category "${category}".`
            : "No expenses recorded yet."
        );
        return;
    }
    const sum = list.reduce((total, expense) => total + expense.amount, 0);
    console.log(category ? `Total for ${category}: ${sum}` : `Total: ${sum}`);
    }
    async removeExpense(position){
        const num = Number(position);
        if (!Number.isInteger(num) || num < 1 || num > this.expenses.length) {
            throw new Error(`No expense at number ${num}. There are only ${this.expenses.length} recorded.`);
        }
        const [removed] = this.expenses.splice(num - 1, 1);
        await save(this.expenses);
        return removed;
    }
    
}


export default ExpenseTracker;