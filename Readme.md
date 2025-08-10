🛡️ MERN Authentication & Role-Based Access Control
This project is a secure MERN stack setup with:

>JWT Authentication for user login & session handling

>Password Hashing using bcrypt

>Role-Based Access Control (Admin, User, etc.)

>Data Validation using validator.js

------------------------------------------------------------------------------------------------------------

🚀 Features


1.User Registration & Login

Passwords are hashed before saving in the database

JWT tokens are generated for authentication

2.Authorization Middleware

Validates tokens before accessing protected routes

Stores authenticated user data in req.result

3.Role-Based Access

Restricts certain endpoints to specific roles (e.g., only Admin can register another Admin)

4.Input Validation

Email, password, and mobile number validation


--------------------------------------------------------------------------------------------------
🛠️ Tech Stack
Frontend: React.js (optional for testing APIs)

Backend: Node.js + Express.js

Database: MongoDB + Mongoose

Auth: JWT + bcrypt

Validation: validator.js
---------------------------------------------------------------------------------------------------

🔑 API Flow
Register User → Validates inputs → Hashes password → Saves to DB

Login User → Checks password → Generates JWT → Stores in cookies

Auth Middleware → Verifies JWT → Finds user → Attaches data to req.result

Role Middleware → Grants or denies access based on role