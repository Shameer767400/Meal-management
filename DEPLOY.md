# Deployment Guide - Hostel Management System

This guide explains how to deploy the **Hostel Management System** to production. We will use **Render** for the Backend (Node/Express + MongoDB) and **Vercel** for the Frontend (React).

## Prerequisites
- GitHub Account (to host your code)
- Render Account (for Backend)
- Vercel Account (for Frontend)
- MongoDB Atlas Account (for cloud Database)

## Step 1: Push to GitHub
1.  Initialize git in the project root:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a new repository on GitHub.
3.  Push your code:
    ```bash
    git remote add origin <your-repo-url>
    git push -u origin master
    ```

## Step 2: Database Setup (MongoDB Atlas)
1.  Create a cluster on MongoDB Atlas (Free Tier).
2.  Create a Database User (Username/Password).
3.  Allow Access from Anywhere (0.0.0.0/0) in Network Access (for simplicity).
4.  Get the Connection String: `mongodb+srv://<username>:<password>@cluster.mongodb.net/hostel-management`

## Step 3: Backend Deployment (Render)
1.  Log in to [Render](https://render.com).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub repository.
4.  Settings:
    - **Root Directory**: `backend`
    - **Build Command**: `npm install`
    - **Start Command**: `node server.js`
5.  **Environment Variables**:
    - `MONGO_URI`: Your MongoDB Atlas connection string.
    - `JWT_SECRET`: A strong secret key.
    - `NODE_ENV`: `production`
6.  Click **Deploy Web Service**.
7.  Copy the URL (e.g., `https://hostel-backend.onrender.com`).

## Step 4: Frontend Deployment (Vercel)
1.  Log in to [Vercel](https://vercel.com).
2.  Click **Add New...** -> **Project**.
3.  Import your GitHub repository.
4.  Settings:
    - **Root Directory**: `frontend`
    - **Framework Preset**: Vite
    - **Build Command**: `npm run build`
    - **Output Directory**: `dist`
5.  **Environment Variables**:
    - `VITE_API_URL`: The Backend URL from Step 3 (e.g., `https://hostel-backend.onrender.com/api`)
    *Note: You may need to update your frontend API calls to use this env var.*
6.  Click **Deploy**.
