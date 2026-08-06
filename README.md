# Supply Chain Management System (SCMS)

A full-stack web application built with React.js, Node.js, Express.js, and MySQL.

---

## 📁 Project Structure

```
SCMS/
├── backend-project/       # Node.js + Express API
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── supplier.js
│   │   ├── shipment.js
│   │   ├── delivery.js
│   │   └── reports.js
│   ├── .env
│   ├── database.sql       ← Run this first!
│   ├── server.js
│   └── package.json
│
└── frontend-project/      # React.js + Vite + Tailwind CSS
    ├── src/
    │   ├── api/axios.js
    │   ├── context/AuthContext.jsx
    │   ├── components/Layout.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Supplier.jsx
    │   │   ├── Shipment.jsx
    │   │   ├── Delivery.jsx
    │   │   └── Reports.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## ✅ Prerequisites

Make sure these are installed on your PC:

1. **Node.js** (v18 or later) → https://nodejs.org
2. **MySQL** (v8.0 or later) → https://dev.mysql.com/downloads/mysql/
3. **Git** (optional) → https://git-scm.com

---

## 🗄️ Step 1: Setup the Database

1. Open **MySQL Workbench** or **MySQL Command Line**
2. Run the SQL file:
   ```sql
   source /path/to/SCMS/backend-project/database.sql
   ```
   Or copy-paste the content of `database.sql` into MySQL Workbench and execute it.

This creates the `SCMS` database with all tables and a default admin user.

---

## ⚙️ Step 2: Configure the Backend

1. Open `backend-project/.env`
2. Update your MySQL password:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
   DB_NAME=SCMS
   JWT_SECRET=scms_secret_key_2026
   PORT=5000
   ```

---

## 🚀 Step 3: Run the Backend

Open a terminal (Command Prompt or PowerShell) in the `backend-project` folder:

```bash
cd backend-project
npm install
npm start
```

The backend will start at: **http://localhost:5000**

You should see:
```
🚀 SCMS Backend running on http://localhost:5000
```

---

## 🌐 Step 4: Run the Frontend

Open a **second** terminal in the `frontend-project` folder:

```bash
cd frontend-project
npm install
npm run dev
```

The frontend will start at: **http://localhost:5173**

---

## 🔑 Step 5: Login

Open your browser and go to: **http://localhost:5173**

Default credentials:
- **Username:** `admin`
- **Password:** `admin123`

---

## 📋 Features

| Feature | Description |
|--------|-------------|
| 🔐 Authentication | JWT-based login with secure sessions |
| 🏭 Suppliers | Add new suppliers (Insert) |
| 📦 Shipments | Add, Edit, Delete shipments (Full CRUD) |
| 🚚 Deliveries | Add, Edit, Delete deliveries (Full CRUD) |
| 📊 Reports | Daily, Weekly, Monthly reports |
| 📱 Responsive | Works on desktop and mobile |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, Vite, Tailwind CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL 8 |
| Auth | JWT (JSON Web Tokens), bcryptjs |
| Routing | React Router DOM v6 |

---

## 🆘 Troubleshooting

**MySQL connection error:**
- Make sure MySQL is running
- Check your password in `.env`
- Make sure the `SCMS` database exists (run `database.sql`)

**Port already in use:**
- Backend: change `PORT=5001` in `.env`
- Frontend: change `port: 5174` in `vite.config.js`

**npm install fails:**
- Make sure Node.js v18+ is installed: `node --version`
