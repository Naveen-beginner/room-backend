export default class Expense {
    constructor({
        id,
        title,
        subtitle,
        amount,
        paidBy,
        category,
        date,
    }) {
        this.id = id;
        this.title = title;
        this.subtitle = subtitle;
        this.amount = Number(amount);
        this.paidBy = paidBy;
        this.category = category;
        this.date = date;
    }
}