# CourseHub Backend API

A RESTful backend API built using **Node.js, Express.js, and MongoDB** for user authentication, course management, and student enrollments.

## 🚀 Features

- **User Authentication:** User registration and login.
- **JWT Authentication:** Secure token-based authentication.
- **Role-Based Authorization:** Separate access permissions for Admin and User roles.
- **Course Management:** APIs for creating, retrieving, updating, and deleting courses.
- **Enrollment Management:** Handles student course enrollments.
- **MongoDB Integration:** Database schemas for managing users, courses, and enrollments.
- **Reusable Middleware:** Authentication, authorization, validation, and error handling.
- **Protected Routes:** Secure API endpoints accessible only to authorized users.

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- dotenv
- Postman

## 📁 Project Structure

```text
CourseHub-Backend/
│
├── middleware/       # Authentication and other middleware
├── routes/           # API route definitions
├── node_modules/     # Project dependencies (not pushed)
│
├── .env              # Environment variables (not pushed)
├── .env.example      # Example environment configuration
├── .gitignore        # Ignored files and folders
├── config.js         # JWT configuration
├── db.js             # MongoDB database connection
├── index.js          # Application entry point
├── package.json      # Project dependencies and scripts
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd CourseHub-Backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Add your configuration:

```env
PORT=5000
JWT_ADMIN_SECRET=your_admin_secret
JWT_USER_SECRET=your_user_secret
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder values with your actual configuration.

### 5. Start the application

```bash
node index.js
```

## 🔐 Authentication and Authorization

The application uses JSON Web Tokens (JWT) to secure API endpoints.

- Admin and User authentication use separate JWT secrets.
- Authentication middleware verifies incoming tokens.
- Role-based authorization restricts access according to user permissions.
- Protected routes require a valid authentication token.

Include the token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🧪 API Testing

API endpoints are tested using **Postman**.

Testing includes:

- User registration and login.
- JWT token generation and verification.
- Admin and User authorization.
- Protected route access.
- Course management operations.
- Student enrollment operations.
- Invalid requests and authentication errors.

## 🔮 Future Improvements

- API documentation using Swagger.
- Automated testing using Jest and Supertest.
- Pagination and search functionality.
- Enhanced API security and rate limiting.

## 👨‍💻 Author

**Aarush Nishad**

Backend Development Project

---

*CourseHub demonstrates RESTful API development, secure authentication, role-based authorization, MongoDB integration, and modular backend architecture.*