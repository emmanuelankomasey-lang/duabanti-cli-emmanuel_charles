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