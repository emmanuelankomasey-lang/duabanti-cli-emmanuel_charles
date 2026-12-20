import ExpenseTracker from './ExpenseTracker.js';


function newExpense(id, description, amount, category){

}
function showHelp() {
    console.log(`
        Expense tracker - track daily spending in cedis

        Usage:
            node index.js add <id> <description> <amount> <category>
            node index.js list
            node index.js total [--category <name>]
        Examples:
            node index.js add "Loaded fries" 100 Food
            node index.js total --category Transport
    `);
}