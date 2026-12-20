import ExpenseTracker from './ExpenseTracker.js';


function showHelp() {
    console.log(`
        Expense tracker - track daily spending in cedis

        Usage:
            node index.js add <id> <description> <amount> <category>
            node index.js list
            node index.js total [--all categories]
            node index.js total [--category <name>]
            node index.js remove <id> <description> <amount> <category>
        Examples:
            node index.js add "Loaded fries" 100 Food
            node index.js total --category Transport
    `);
}