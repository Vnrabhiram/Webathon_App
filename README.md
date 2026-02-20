# Smart Campus Collaboration Platform

A full-stack web application for intelligent, fair, and sustainable team formation for campus projects, hackathons, and research initiatives.

## Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Socket.IO Client
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.IO
- JWT Authentication
- bcrypt
- Nodemailer

## Features

- **Authentication System**: Email verification, JWT-based auth, password reset with OTP
- **User Profiles**: Skills, experience, availability tracking
- **Project Management**: Create, search, and manage projects
- **Intelligent Matching**: AI-powered team formation with fairness algorithm
- **Application Workflow**: Apply, interview, accept/reject
- **Project Workspace**: Group chat, task board, threaded discussions
- **Real-time Communication**: Socket.IO for chat and notifications
- **Search & Discovery**: Filter projects by skills, category, role

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- Gmail account for email functionality

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Configure environment variables in .env:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Configure environment variables:
```
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm start
```

The application will open at http://localhost:3000

## Deployment

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project to Vercel
3. Set REACT_APP_API_URL to your backend URL
4. Deploy

### Database (MongoDB Atlas)
1. Create cluster on MongoDB Atlas
2. Whitelist IP addresses
3. Get connection string
4. Update MONGODB_URI in backend

## API Endpoints

### Authentication
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/auth/verify-email/:token
- POST /api/auth/forgot-password
- POST /api/auth/reset-password
- GET /api/auth/me

### Projects
- POST /api/projects
- GET /api/projects
- GET /api/projects/:id
- PUT /api/projects/:id
- POST /api/projects/:id/apply
- POST /api/projects/:id/applications
- GET /api/projects/:id/suggestions
- GET /api/projects/recommendations

### Users
- PUT /api/users/profile
- GET /api/users/profile/:id
- GET /api/users/search

### Messages
- GET /api/messages/:projectId
- POST /api/messages/:projectId

### Interviews
- POST /api/interviews
- GET /api/interviews
- GET /api/interviews/:id

### Notifications
- GET /api/notifications
- PUT /api/notifications/:id/read

## License

MIT
