# Week 11: Databases (SQL & NoSQL) & Authentication

## Author
- **Name:** Pius Kamau
- **GitHub:** [@pius-kamau](https://github.com/pius-kamau)
- **Date:** August 27, 2026

## Project Description
CommunityHub API is a complete backend solution with MongoDB database integration and JWT authentication. It provides a RESTful API for managing community posts with user authentication, authorization, and data persistence.

## Technologies Used
- Node.js (v20.20.2)
- Express.js (v4.18.2)
- MongoDB Atlas (NoSQL Database)
- Mongoose ODM
- JSON Web Tokens (JWT) for authentication
- bcryptjs for password hashing
- dotenv for environment configuration
- SQLite (for SQL fundamentals exercise)

## Features

### Database Features
- **MongoDB Integration**: Persistent data storage with Mongoose
- **Data Models**: Post, Comment, and User models with relationships
- **CRUD Operations**: Full Create, Read, Update, Delete for all resources
- **Query Features**: Filtering, sorting, pagination, and text search
- **Virtual Fields**: Comment counts and populated references

### Authentication Features
- **User Registration**: Secure signup with validation
- **User Login**: JWT-based authentication
- **Protected Routes**: Token validation middleware
- **Role-Based Access**: User and Admin roles
- **Password Hashing**: bcrypt for secure password storage
- **Profile Management**: Update user profile and change password

### Security Features
- **Input Validation**: All user input is validated
- **XSS Protection**: Content sanitization
- **No SQL Injection**: Mongoose prevents injection
- **Secure Password Storage**: Hashed passwords only
- **JWT Security**: Signed tokens with expiration
- **Generic Error Messages**: No leaking of sensitive info

## API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| PUT | `/api/auth/profile` | Update profile | Yes |
| PUT | `/api/auth/change-password` | Change password | Yes |

### Posts
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/posts` | Get all posts (with filters) | No |
| GET | `/api/posts/:id` | Get single post | No |
| POST | `/api/posts` | Create post | Yes |
| PUT | `/api/posts/:id` | Update post | Yes (owner) |
| DELETE | `/api/posts/:id` | Delete post | Yes (owner/admin) |
| PATCH | `/api/posts/:id/like` | Like a post | Yes |
| PATCH | `/api/posts/:id/unlike` | Unlike a post | Yes |

### Comments
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/posts/:postId/comments` | Get comments | No |
| POST | `/api/posts/:postId/comments` | Add comment | Yes |
| PUT | `/api/posts/:postId/comments/:commentId` | Update comment | Yes (owner) |
| DELETE | `/api/posts/:postId/comments/:commentId` | Delete comment | Yes (owner/admin) |

### Health & Info
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api` | API information |

## Project Structure
iyf-s11-week-11-pius-kamau/
├── src/
│ ├── config/
│ │ └── database.js # MongoDB connection
│ ├── models/
│ │ ├── User.js # User model
│ │ ├── Post.js # Post model
│ │ └── Comment.js # Comment model
│ ├── controllers/
│ │ ├── authController.js # Auth logic
│ │ ├── postsController.js # Post CRUD
│ │ └── commentsController.js # Comment CRUD
│ ├── middleware/
│ │ ├── auth.js # JWT verification
│ │ └── errorHandler.js # Error handling
│ ├── routes/
│ │ ├── auth.js # Auth routes
│ │ ├── posts.js # Post routes
│ │ ├── comments.js # Comment routes
│ │ └── index.js # Route aggregator
│ └── app.js # Express app
├── server.js # Server entry point
├── sql-exercise.sql # SQL fundamentals exercise
├── test-db.js # Database connection test
├── test-api.sh # API test script
├── .env.example # Environment template
├── .gitignore # Git ignore file
├── package.json # Dependencies
└── README.md # Documentation

text

## How to Run

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB Atlas account (or local MongoDB)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/pius-kamau/iyf-s11-week-11-pius-kamau.git
cd iyf-s11-week-11-pius-kamau
Install dependencies:

bash
npm install
Create MongoDB Atlas account and cluster:

Go to MongoDB Atlas

Create a free cluster

Add database user (username/password)

Whitelist IP (0.0.0.0/0 for development)

Get connection string

Create .env file:

bash
cp .env.example .env
Update .env with your MongoDB URI and JWT secret:

env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/community-hub
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
Start the server:

bash
npm start
Or for development with auto-restart:

bash
npm run dev
Testing with curl
Authentication
bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"pius","email":"pius@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"pius@example.com","password":"password123"}'

# Get current user (replace TOKEN with your JWT)
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
Posts
bash
# Get all posts
curl http://localhost:3000/api/posts

# Create post (authenticated)
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"My Post","content":"This is my first post"}'

# Like a post
curl -X PATCH http://localhost:3000/api/posts/POST_ID/like \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
SQL Fundamentals Exercise
The sql-exercise.sql file contains a complete SQL exercise covering:

Creating tables

Inserting data

Querying with WHERE, ORDER BY

JOIN operations

Aggregation (COUNT, SUM, AVG)

GROUP BY clauses

Run with SQLite:

bash
sqlite3 community.db < sql-exercise.sql
When to choose SQL vs NoSQL
Choose SQL when:

You need ACID transactions and data integrity

Your data has clear relationships and complex queries

You need robust reporting and analytics

Financial or inventory systems requiring consistency

Choose NoSQL when:

You need high scalability and performance

Your data schema is flexible or evolving

You're building real-time applications

Large-scale content management or IoT applications

Lessons Learned
MongoDB Integration: Setting up MongoDB Atlas and connecting with Mongoose

Data Modeling: Creating schemas with relationships (references and population)

Authentication: Implementing JWT-based authentication with password hashing

Authorization: Role-based access control and resource ownership

Security: Password hashing, token validation, input sanitization

Error Handling: Comprehensive error handling with proper status codes

API Design: RESTful principles with consistent response structures

SQL Fundamentals: Understanding relational databases and SQL queries

Challenges Faced
MongoDB Connection: Ensuring stable connection and handling disconnections

Password Hashing: Properly hashing passwords with bcrypt and comparing correctly

JWT Implementation: Secure token generation, verification, and expiration

Authorization Logic: Implementing ownership checks and role-based access

Population: Properly populating related data in queries

SQL Exercise: Understanding JOIN operations and relationships

Security Considerations
🔒 All passwords are hashed with bcrypt (12 salt rounds)

🔒 JWT tokens are signed and have expiration times

🔒 API returns generic error messages to prevent information leakage

🔒 Environment variables keep secrets out of code

🔒 Input validation on all user inputs

🔒 Ownership verification for resource access

🔒 Role-based access control for admin operations

Future Improvements
□ Add password reset functionality
□ Email verification on registration
□ Rate limiting for API endpoints
□ Refresh tokens implementation
□ Unit and integration tests
□ API documentation with Swagger
□ CORS configuration
□ File upload functionality
