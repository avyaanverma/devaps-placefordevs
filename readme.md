# Devaps

A modern full-stack platform for developers to showcase projects, publish technical blogs, build portfolios, and connect with other developers.

---

## Features

### Authentication System
- User Signup & Login
- JWT Authentication
- Protected Routes
- Secure Password Hashing

### Developer Profiles
- Profile Creation
- Bio & Skills
- Social Links
- Portfolio Showcase

### Project Showcase
- Create Projects
- Add Tech Stack
- GitHub & Live Links
- CRUD Operations

### Tech Blogs
- Create & Publish Blogs
- Tags & Categories
- Dynamic Blog Pages

### Search & Discovery
- Search Developers
- Search Projects
- Filter by Technologies

---

## Tech Stack

### Frontend
- React
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

## Folder Structure

```bash
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/devconnect.git
```

### Backend Setup

```bash
cd backend
npm install
```

### Create .env File

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

### Run Server

```bash
npm run dev
```

---

## API Routes

### Auth Routes

```bash
POST   /api/auth/register
POST   /api/auth/login
```

### Project Routes

```bash
GET    /api/projects
GET    /api/projects/:id
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
```

### Blog Routes

```bash
GET    /api/blogs
GET    /api/blogs/:id
POST   /api/blogs
PUT    /api/blogs/:id
DELETE /api/blogs/:id
```

---

## Future Features

- Real-Time Messaging
- Follow System
- Likes & Comments
- Notifications
- GitHub API Integration
- Markdown Blog Editor

---

## Author

Avyaan Verma

---

## License

MIT License