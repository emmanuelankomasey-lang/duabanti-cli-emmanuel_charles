import ExpenseTracker from "./ExpenseTracker.js";

function parseExpense(args) {
    const [id, description, rawAmount, category = "Other", rawDate] = args;

    if (!id || !description?.trim()) {
        throw new Error('Usage: node index.js add <id> "<description>" <amount> [category]');
    }

    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error(`Amount must be a positive number, got: "${rawAmount}"`);
    }

    if (!category.trim()) {
        throw new Error("Category cannot be empty.");
    }

    let date = new Date().toISOString().slice(0, 10);
    if (rawDate) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
            throw new Error(`Date must be YYYY-MM-DD, got: "${rawDate}"`);
        }
        date = rawDate;
    }

    return { id, description: description.trim(), amount, category, date};
}

function parseCategory(args) {
    if (args.length === 0) return undefined;
    if (args.length === 2 && args[0] === "--category" && args[1].trim()) {
        return args[1];
    }
    throw new Error("Expected [--category <name>].");
}

function showHelp() {
    console.log(`
Expense tracker - track daily spending in cedis

Usage:
    node index.js add <id> <description> <amount> [category]
    node index.js list [--category <name>]
    node index.js total [--category <name>]
    node index.js remove <number>

Examples:
    node index.js add 1 "Loaded fries" 100 Food
    node index.js list --category Food
    node index.js total --category Transport
    node index.js remove 1
`);
}

async function main() {
    const [command, ...args] = process.argv.slice(2);

    if (!command || command === "help") {
        showHelp();
        return;
    }

    const tracker = new ExpenseTracker();
    await tracker.init();

    switch (command) {
        case "add": {
            const expense = parseExpense(args);
            await tracker.addExpense(
                expense.id,
                expense.description,
                expense.amount,
                expense.category,
                expense.date
            );
            console.log(`Added: ${expense.description}`);
            break;
        }
        case "list":
            tracker.list(parseCategory(args));
            break;
        case "total":
            tracker.getTotal(parseCategory(args));
            break;
        case "remove": {
            if (args.length !== 1) {
                throw new Error("Usage: node index.js remove <number>");
            }
            const removed = await tracker.removeExpense(args[0]);
            console.log(`Removed: ${removed.description}`);
            break;
        }
        default:
            showHelp();
            throw new Error(`Unknown command: ${command}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
