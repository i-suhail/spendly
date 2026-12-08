# Spendly — Personal Finance Management System

## Overview

Spendly is a full-stack personal finance management web application developed to help users efficiently manage their income, expenses, budgets, recurring bills, digital payments, and financial analytics through an interactive dashboard.

The system was developed using Flask, MySQL, HTML, CSS, and Vanilla JavaScript following a modular full-stack architecture. The application focuses on secure authentication, financial tracking, data visualization, payment gateway integration, and user personalization.

---

# Key Features

## Authentication & Security

* Secure user registration and login
* JWT-based authentication
* Access token and refresh token mechanism
* Password hashing using bcrypt
* Protected API routes
* Session management and logout support

---

## Dashboard Management

* Real-time financial overview
* Monthly income and expense tracking
* Savings calculation
* Savings rate monitoring
* Recent transaction activity
* Financial summary cards
* Interactive analytics charts

---

## Transaction Management

* Add income and expense transactions
* Transaction categorization
* Search transactions
* Filter by category and transaction type
* Pagination support
* Transaction analytics and summaries
* Dynamic transaction history

---

## Budget Management

* Create monthly, weekly, and yearly budgets
* Spending limit monitoring
* Budget progress visualization
* Remaining balance calculation
* Category-based budget tracking

---

## Bill & Recurring Payment Management

* Add recurring bills
* Due date management
* Upcoming bill tracking
* Overdue payment monitoring
* Bill payment status management

---

## Payment Management

* Payment card management
* Razorpay payment gateway integration
* Stripe payment gateway integration
* Payment verification workflow
* Simulated peer-to-peer money transfer
* UPI and bank transfer simulation

---

## Analytics & Insights

* Monthly financial summaries
* Expense breakdown by category
* Savings insights
* Spending pattern visualization
* Financial trend analysis
* Interactive charts and donut graphs

---

# Technology Stack

## Frontend

* HTML5
* CSS3
* Vanilla JavaScript

## Backend

* Flask
* Flask-CORS
* Flask-SQLAlchemy
* Flask-Migrate

## Database

* MySQL

## Authentication & Security

* JWT (JSON Web Tokens)
* bcrypt

## Payment Integration

* Razorpay
* Stripe

---

# Software Architecture

The application follows a modular full-stack architecture.

## Backend Architecture

```text
backend/
│
├── app.py
├── requirements.txt
├── .env.example
│
├── config/
│   ├── settings.py
│   └── database.py
│   └── __init__.py
│
├── middleware/
│   └── auth.py
│   └── __init__.py
│
├── models/
│   ├── user.py
│   ├── transaction.py
│   ├── budget.py
│   ├── bill.py
│   ├── payment.py
│   ├── refresh_token.py
│   ├── category.py
│   └── __init__.py
│
├── routes/
│   ├── auth.py
│   ├── transactions.py
│   ├── analytics.py
│   ├── budgets.py
│   ├── bills.py
│   ├── payments.py
│   ├── dashboard.py
│   └── categories.py
│   └── __init__.py
│
├── utils/
│   └── helpers.py
│   └── __init__.py

```

---

## Frontend Architecture

```text
frontend/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── config.js
│   ├── common.js
│   ├── api.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── transactions.js
│   ├── analytics.js
│   ├── budgets.js
│   ├── payments.js
│   ├── transfer.js
│   ├── bills.js
│   └── settings.js
│
```
---

# Database Design

The system uses MySQL relational database management.

## Main Tables

* users
* transactions
* budgets
* bills
* payment_cards
* payment_orders
* refresh_tokens
* categories

---

# Installation & Setup Guide

## Step 1 — Install Required Software

Install:

* Python 3.12+
* MySQL Server
* VS Code (recommended)

---

## Step 2 — Clone Project

```bash
git clone <repository-url>
cd Spendly
```

---

## Step 3 — Create Virtual Environment

```bash
python -m venv venv
```

---

## Step 4 — Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

---

## Step 5 — Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Step 6 — Configure Environment Variables

Create `.env` file using `.env.example`

Example:

```env
SECRET_KEY=spendly-secret-key
DEBUG=true

MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DB=spendly

JWT_SECRET_KEY=jwt-secret-key
JWT_ACCESS_HOURS=24
JWT_REFRESH_DAYS=30
```

---

## Step 7 — Create Database

```sql
CREATE DATABASE spendly;
```

---

## Step 8 — Run Backend Server

```bash
python app.py
```

Backend runs at:

```text
http://localhost:5000
```

---

## Step 9 — Run Frontend

Open `frontend/index.html` using Live Server.

Frontend runs at:

```text
http://127.0.0.1:5500
```

---

# API Endpoints

| Module         | Endpoint          |
| -------------- | ----------------- |
| Authentication | /api/auth         |
| Transactions   | /api/transactions |
| Budgets        | /api/budgets      |
| Bills          | /api/bills        |
| Payments       | /api/payments     |
| Dashboard      | /api/dashboard    |
| Categories     | /api/categories   |

---

# Security Features

* JWT authentication
* Refresh token mechanism
* Password hashing with bcrypt
* Protected API middleware
* Secure environment variable handling
* Payment signature verification
* Role-based request validation

---

# User Workflow

1. User registers or logs into the platform
2. Dashboard displays financial overview
3. User adds income and expense transactions
4. Budgets and bills are managed
5. Analytics are generated dynamically
6. Payments and transfers are processed
7. User monitors financial insights and savings

---

# Challenges Faced

* Implementing JWT authentication securely
* Managing modular frontend architecture
* Integrating payment gateways
* Synchronizing frontend-backend communication
* Building responsive financial analytics
* Maintaining reusable code structure

---

# Future Enhancements

* AI-powered financial insights
* Mobile application support
* OCR bill scanning
* Email and SMS notifications
* Investment portfolio tracking
* Export reports as PDF
* Multi-user collaboration
* Cloud deployment support

---

# Learning Outcomes

This project helped in understanding:

* Full-stack web development
* REST API development
* Authentication systems
* Database design
* Payment gateway integration
* Frontend modularization
* Software architecture principles

---


# Conclusion

Spendly demonstrates a scalable and modular financial management platform that combines authentication, analytics, payment workflows, budgeting, and personalized tracking into a single full-stack application.

The project was designed with focus on usability, maintainability, security, and real-world financial management functionality.
