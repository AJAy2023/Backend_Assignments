# Node.js Backend – Environment Setup & Error Handling

A beginner-friendly backend project built with **Node.js** and **Express.js** that demonstrates how real-world servers handle environment configuration, API health checks, and centralized error handling.

This project is intentionally kept simple and implemented in a **single file (`index.js`)** to focus on core backend concepts.

---

##  Features

- Environment configuration using `.env`
- Development & production mode setup
- Basic health-check API
- Proper 404 (route not found) handling
- Centralized global error handler
- Clean Express middleware flow

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **dotenv**
- **nodemon** (development only)

---

## 📁 Project Structure

.
├── index.js|
├── .env|
├── package.json|
└── README.md|



---

## ⚙️ Environment Variables

The project uses environment variables to manage configuration.

### `.env` example

PORT=7000
NODE_ENV=development



### Variables Explained

| Variable | Description |
|--------|------------|
| PORT | Port on which the server runs |
| NODE_ENV | Application environment (`development` or `production`) |

---

## ▶️ Getting Started

### Install dependencies

```bash
npm install

Run in development mode:
npm run dev
Run in production mode:
npm start

 API Endpoints:

 | Request      | Expected Status           |
| ------------ | ------------------------- |
| `/`          | 200 OK                    |
| `/abc`       | 404 Not Found             |
| Server error | 500 Internal Server Error |

GET /

Health-check endpoint to verify server status.

Sample Response
{
  "status": "ok",
  "message": "hello world!",
  "environment": "development",
  "timestamp": "2026-01-21T10:30:00.000Z"
}

Express Middleware Flow:
Incoming Request
   ↓
Route Handlers
   ↓
404 Middleware (if no route matched)
   ↓
Global Error Handler
   ↓
Response Sent


---
