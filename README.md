# Promise Backend - API Server

Express.js backend for the Promise expense tracking application.

## 📦 Installation

```bash
npm install
```

## 🚀 Running

### Development
```bash
npm start
```

### With Watch Mode (Auto-reload)
```bash
npm run dev
```

Server runs on `http://localhost:3000`

## 🏗️ Architecture

- **Framework**: Express.js
- **Data Storage**: JSON file (`data/room.json`)
- **CORS**: Enabled for all origins
- **Body Parser**: JSON

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Get All Expenses
```
GET /expenses
```
**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Milk",
    "subtitle": "Morning milk",
    "amount": 120,
    "paidBy": "user1",
    "category": "Food",
    "date": "2026-06-23"
  }
]
```

### 2. Add Expense
```
POST /expenses
Content-Type: application/json
```
**Request Body:**
```json
{
  "title": "Lunch",
  "subtitle": "Restaurant",
  "amount": 450,
  "paidBy": "user1",
  "category": "Food",
  "date": "2026-06-23"
}
```
**Response:** (201 Created)
```json
{
  "id": "generated-uuid",
  "title": "Lunch",
  "subtitle": "Restaurant",
  "amount": 450,
  "paidBy": "user1",
  "category": "Food",
  "date": "2026-06-23"
}
```

### 3. Delete Expense
```
DELETE /expenses/:id
```
**Response:** (200 OK)
```json
{
  "success": true,
  "message": "Expense deleted successfully"
}
```

### 4. Get Balances
```
GET /expenses/balances
```
**Response:**
```json
{
  "user1": 250,
  "user2": -125,
  "user3": -125,
  "user4": 0
}
```

## 👥 User Configuration

Users defined in `constants/users.constants.js`:
- **user1**: Naveen
- **user2**: Ravi
- **user3**: Sai
- **user4**: Kiran

## 💾 Data Storage

All expense data is stored in `data/room.json`:
```json
{
  "expenses": [
    {
      "id": "uuid",
      "title": "...",
      "subtitle": "...",
      "amount": 0,
      "paidBy": "userX",
      "category": "...",
      "date": "YYYY-MM-DD"
    }
  ]
}
```

## 🔄 Balance Calculation Algorithm

For each expense:
1. Calculate per-person share: `amount / number_of_users`
2. Payer gets credit: `amount - share`
3. Non-payers get debit: `-share`

Example:
- user1 pays 300 for 3 people
- share = 100 each
- user1 balance: +200 (300 - 100)
- user2 balance: -100
- user3 balance: -100

## 🛡️ Error Handling

All endpoints include error handling:
- 400: Bad Request (missing/invalid fields)
- 404: Not Found (expense doesn't exist)
- 500: Internal Server Error

Error Response:
```json
{
  "error": "Error message",
  "message": "Detailed message (dev mode only)"
}
```

## 📝 Logging

All requests are logged with:
- HTTP Method
- Request Path
- Timestamp

Example:
```
POST /api/expenses 2026-06-23T10:30:45.123Z
GET /api/expenses/balances 2026-06-23T10:30:50.456Z
```

## 🔧 File Structure

```
backend/
├── server.js              # Main entry point
├── routes/
│   └── expense.routes.js  # Expense endpoints
├── controllers/
│   └── expense.controller.js  # Business logic
├── models/
│   └── expense.model.js   # Data model
├── constants/
│   └── users.constants.js # User definitions
├── utils/
│   └── file.helper.js     # File I/O helpers
├── data/
│   └── room.json          # Data storage
├── package.json
└── README.md
```

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Use different port
PORT=3001 npm start
```

### Data File Not Found
- Ensure `data/` directory exists
- File will auto-create if missing

### CORS Issues
- CORS is enabled for all origins
- Check frontend API URL configuration

## 📋 Requirements

- Node.js 14+
- npm 6+

## 🔗 Related Documentation

- [Frontend Setup](../SETUP_GUIDE.md)
- [Quick Start](../QUICK_START.md)

---

**Backend is ready!** Connect your Flutter app to start syncing expenses.
