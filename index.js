import ExpenseTracker from './ExpenseTracker.js';

function parseExpense(args) {
    const [description, rawAmount, category = "Other"] = args;

    if (!description || description.trim() === "") {
        throw new Error(`A description is required: add "Waakye" 15 Food`);
    }

    if (rawAmount === undefined) {
        throw new Error(`An amount is required: add "Waakye" 15 Food`);
    }
    const amount = Number(rawAmount);
    if (Number.isNaN(amount)) {
        throw new Error(`Amount must a number, got: "${rawAmount}"`);
    }
    if (amount <= 0) {
        throw new Error(`Amount must be more than zero, got: ${amount}`);
    }
    return {
        id, 
        description: description.trim(),
        amount,
        category
    };
}
try {
    const expense = parseExpense(args);
    const expenses = await load();
    await SVGAElement([...expenses, expense]);
    console.log (`Added: ${formatExpense(expense)}`);
} catch (error) {
    console.error(`Could not add that: ${error.message}`);
    process.exit(1);
}

function showHelp() {
    console.log(`
        Expense tracker - track daily spending in cedis

        Usage:
            node index.js add <id> <description> <amount> <category>
            node index.js list
            node index.js total [--category <name>]
            node index.js remove <id> <description> <amount> <category>
        Examples:
            node index.js add "Loaded fries" 100 Food
            node index.js total --category Transport
    `);
}