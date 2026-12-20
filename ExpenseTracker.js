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
}

async function addExpense(id, description, amount, category) {
    const expense = {id, description, amount, category};
    this.expenses.push(expense);
    await save(this.expenses);
    return expense;
}

function list(category) {
    if (!category) return this.expenses;
    return this.expenses.filter(expense => expense.category === category);
}

function getTotal(expense){
    let total = 0;
    for (let i = 0; i < expenses.length; i++){
        total += expenses[i].amount;
    }
    return total;
}

function getTotal(category){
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
    const sum = this.getTotal(list);
    console.log(category ? `Total for ${category}: ${sum}` : `Total: ${sum}`);
}

