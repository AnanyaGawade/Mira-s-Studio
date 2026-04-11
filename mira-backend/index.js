const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");

const app = express();

// ===== MIDDLEWARE =====
app.use(cors({
  origin: "*"   // allow frontend (Vercel)
}));
app.use(express.json());

// ===== DATABASE CONNECTION =====
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,  // ✅ from Render ENV
  ssl: {
    rejectUnauthorized: false,
  },
});

// Test DB connection
pool.connect((err) => {
  if (err) {
    console.error("❌ Database connection error:", err);
  } else {
    console.log("✅ Connected to PostgreSQL");
  }
});

// ===== ROUTES =====

// Default route
app.get("/", (req, res) => {
  res.send("MIRA Beauty Backend Running");
});

// ===== SIGNUP =====
app.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const userCheck = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users(email, password) VALUES($1, $2)",
      [email, hashedPassword]
    );

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Signup error" });
  }
});

// ===== LOGIN =====
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = result.rows[0];

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      "SECRET_KEY",
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login error" });
  }
});

// ===== PROFILE =====
app.get("/profile", (req, res) => {
  res.json({ message: "Protected route working" });
});

// ===== GET ALL SERVICES =====
app.get("/services", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM services");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// ===== GET SINGLE SERVICE =====
app.get("/service/:name", async (req, res) => {
  try {
    const name = decodeURIComponent(req.params.name); // ✅ fix for spaces

    const result = await pool.query(
      "SELECT * FROM services WHERE name = $1",
      [name]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(result.rows[0]); // includes description, category etc
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});