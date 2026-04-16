# Group 10 HW7 - Task Management Application

## 📌 Overview
This is a full-stack task management web application built using Node.js, Express, and MongoDB Atlas.  
The application allows users to register, log in, and manage personal to-do lists. Each user has their own isolated data.

---

## 🚀 Features

- User registration with:
  - Username
  - Email
  - Phone number
  - Password (hashed using bcrypt)

- Secure login system:
  - Login using username or email
  - Password verification using bcrypt hashing

- Personal task lists per user:
  - Each user has their own lists
  - Each list contains multiple tasks (text entries)

- Task management:
  - Add tasks
  - Track completion status (true/false)

- MongoDB Atlas cloud database integration

---

## 🧠 Data Structure

### 📋 List
Each list belongs to a specific user.

- Title (String)
- userId (ObjectId reference to User)
- Entries (Array of Text Entries)

### 📝 Text Entry
Each task inside a list.

- text (String)
- status (Boolean) → completed or not

---

## 🗄️ Database
- Database Name: `Group-10-HW7`
- Hosted using MongoDB Atlas

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- HTML/CSS (frontend)
- dotenv

---

## 📁 Project Structure
