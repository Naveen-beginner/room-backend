import { v4 as uuid } from "uuid";
import Expense from "../models/expense.model.js";
import { USERS } from "../constants/users.constants.js";
import {
    readData,
    writeData,
} from "../utils/file.helper.js";

export const getExpenses = (req, res) => {
    try {
        const data = readData();
        res.status(200).json(data.expenses || []);
    } catch (error) {
        console.error('Error fetching expenses:', error);
        res.status(500).json({ error: 'Failed to fetch expenses' });
    }
};

export const addExpense = (req, res) => {
    try {
        const { title, subtitle, amount, paidBy, category, date } = req.body;

        // Validate required fields
        if (!title || !subtitle || !amount || !paidBy || !category || !date) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const data = readData();

        const expense = new Expense({
            id: uuid(),
            title,
            subtitle,
            amount,
            paidBy,
            category,
            date,
        });

        data.expenses.unshift(expense);
        writeData(data);

        res.status(201).json(expense);
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ error: 'Failed to add expense' });
    }
};

export const deleteExpense = (req, res) => {
    try {
        const data = readData();
        const initialLength = data.expenses.length;

        data.expenses = data.expenses.filter(
            (expense) => expense.id !== req.params.id
        );

        if (data.expenses.length === initialLength) {
            return res.status(404).json({ error: 'Expense not found' });
        }

        writeData(data);

        res.json({
            success: true,
            message: 'Expense deleted successfully',
        });
    } catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ error: 'Failed to delete expense' });
    }
};

export const getBalances = (req, res) => {
    try {
        const data = readData();
        const balances = {};

        USERS.forEach((user) => {
            balances[user.id] = 0;
        });

        data.expenses.forEach((expense) => {
            const share =
                Number(expense.amount) / USERS.length;

            balances[expense.paidBy] +=
                Number(expense.amount) - share;

            USERS.forEach((user) => {
                if (user.id !== expense.paidBy) {
                    balances[user.id] -= share;
                }
            });
        });

        res.json(balances);
    } catch (error) {
        console.error('Error calculating balances:', error);
        res.status(500).json({ error: 'Failed to calculate balances' });
    }
};