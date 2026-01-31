const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = process.env.JWT_SECRET || "mern_stack_secret_123";

// Middleware to protect routes
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) { res.status(403).json({ error: "Invalid token" }); }
};

// Route to get a "Fake" Token for the demo
app.get('/api/token', (req, res) => {
  const token = jwt.sign({ user: "Developer" }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});

app.post('/api/submit', auth, (req, res) => {
  // Simulate DB save
  res.status(200).json({ message: "Success", details: req.body });
});

app.listen(8080, () => console.log("Backend on port 8080"));