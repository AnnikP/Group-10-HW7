// server/server.js
import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import User from "./models/User.js";
import List from "./models/listSchema.js";

dotenv.config();

const app = express();

// Fix for ES modules path (__dirname equivalent)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend (client folder)
app.use(express.static(path.join(__dirname, "../client")));


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


// ---------------- REGISTER ----------------
app.post("/register", async (req, res) => {
  try {
    const { username, email, phone, password, confirmPassword } = req.body;

    if (password !== confirmPassword ) {
        return res.status(400).send("Passwords do not match");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      phone,
      password: hashedPassword
    });

    await newUser.save();
    res.send("User registered successfully");
  } catch (err) {
    res.status(500).send("Error registering user");
  }
});


// ---------------- LOGIN ----------------
app.post("/login", async (req, res) => {
  try {
    const { login, password } = req.body;

    // find by username phone, or email
    const user = await User.findOne({
      $or: [
        { username: login },
        { phone: login},
        { email: login }
      ]
    });

    if (!user) return res.send("User not found");

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.send("Invalid password");

    res.send("Login successful!");
  } catch (err) {
    res.status(500).send("Login error");
  }
});

// Create List model
app.post("/create-list", async (req, res) => {
  const { title, userId } = req.body;

  const newList = new List({
    title,
    userId,   // 🔑 ownership
    entries: []
  });

  await newList.save();
  res.send("List created");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});