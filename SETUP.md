# Quick Setup Guide

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and email credentials
npm run dev
```

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## 3. MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to backend/.env as MONGODB_URI

## 4. Email Setup (Gmail)

1. Enable 2-factor authentication
2. Generate app password
3. Add to backend/.env as EMAIL_USER and EMAIL_PASS

## Default Ports

- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## First Steps

1. Sign up at http://localhost:3000/signup
2. Verify email
3. Login and complete profile
4. Create or browse projects
