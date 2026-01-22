# Hostel Meal Management System 🍔

A robust, production-ready MERN stack application designed to streamline hostel meal bookings, reduce food wastage, and manage student grievances efficiently.

## 🚀 Live Demo
*(Add your deployment link here once deployed, e.g., https://hostel-eats.onrender.com)*

## ✨ Key Features

### 🎓 For Students
- **Smart Meal Booking**: Book meals (Breakfast, Lunch, Dinner) in advance.
- **Strict Time Enforcement**: Server-side validation prevents late bookings (e.g., Breakfast must be booked the previous night).
- **Issue Tracking**: Raise tickets for maintenance, food, or hygiene issues with priority levels.
- **Mobile-First Design**: Fully responsive UI optimized for smartphones.

### 🛡️ For Admins
- **Dashboard Analytics**: Visualize meal demand and student statistics.
- **Menu Management**: Create and manage daily menus easily.
- **Ticket Management**: View, update, and resolve student tickets.
- **Role-Based Access**: Secure admin-only routes and actions.

## 🛠️ Technology Stack

- **Frontend**: React.js, Vite, Context API, Vanilla CSS (Valmar Design System)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt
- **Tools**: Recharts (Analytics), Lucide React (Icons), Concurrently

## 📂 Project Structure

```bash
hostel-management-system/
├── backend/                 # API & Database Logic
│   ├── config/              # DB Connections
│   ├── controllers/         # Business Logic
│   ├── models/              # Database Schemas
│   ├── routes/              # API Endpoints
│   └── server.js            # Entry Point
├── frontend/                # React Application
│   ├── src/
│   │   ├── components/      # Reusable UI
│   │   ├── context/         # Global State (Auth)
│   │   └── pages/           # Application Views
└── DEPLOY.md                # Deployment Guide
```

## ⚡ Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed (or Atlas URI)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Shameer767400/Meal-management.git
    cd Meal-management
    ```

2.  **Install Dependencies**
    ```bash
    npm run install-all
    ```

3.  **Environment Setup**
    - Create a `.env` file in `backend/` folder:
    ```env
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_secret_key
    ```

4.  **Run Locally**
    ```bash
    npm run dev
    ```
    - Frontend: `http://localhost:5173`
    - Backend: `http://localhost:5000`

## 🔒 Booking Rules (Time Windows)

| Meal Type | Booking Window | Restriction |
|-----------|----------------|-------------|
| **Breakfast** | 8:00 PM - 9:30 PM | Must book Previous Night |
| **Lunch** | 8:00 AM - 9:30 AM | Same Day only |
| **Dinner** | 11:30 AM - 2:00 PM | Same Day only |

## 🤝 Contributing
1. Fork the repo
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License
Distributed under the MIT License.
