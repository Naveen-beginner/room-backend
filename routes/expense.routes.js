import { Router } from "express";
import {
    addExpense,
    getExpenses,
    deleteExpense,
    getBalances,
} from "../controllers/expense.controller.js";

const router = Router();

router.get("/", getExpenses);
router.get("/balances", getBalances);
router.post("/", addExpense);
router.delete("/:id", deleteExpense);

export default router;