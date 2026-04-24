const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const SECRET = process.env.JWT_SECRET;

// Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/register', (req, res) => {
  const { username, password, role, full_name, email } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);
  
  try {
    const info = db.prepare('INSERT INTO users (username, password, role, full_name, email) VALUES (?, ?, ?, ?, ?)').run(username, hashedPassword, role, full_name, email);
    res.status(201).json({ id: info.lastInsertRowid });
  } catch (err) {
    res.status(400).json({ error: 'Username or Email already exists' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  
  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, username: user.username, role: user.role, full_name: user.full_name } });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Notifications
app.get('/api/notifications', authenticateToken, (req, res) => {
  const notifications = db.prepare('SELECT * FROM notifications WHERE target_role = ? OR target_role = "all" ORDER BY created_at DESC').all(req.user.role);
  res.json(notifications);
});

app.post('/api/notifications', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') return res.sendStatus(403);
  const { title, message, target_role } = req.body;
  db.prepare('INSERT INTO notifications (title, message, target_role) VALUES (?, ?, ?)').run(title, message, target_role);
  res.sendStatus(201);
});

// Dashboard Stats
app.get('/api/stats', authenticateToken, (req, res) => {
  const studentCount = db.prepare('SELECT COUNT(*) as count FROM students').get().count;
  const teacherCount = db.prepare('SELECT COUNT(*) as count FROM teachers').get().count;
  const courseCount = db.prepare('SELECT COUNT(*) as count FROM courses').get().count;
  res.json({ students: studentCount, teachers: teacherCount, courses: courseCount });
});

// Students CRUD (simplified)
app.get('/api/students', authenticateToken, (req, res) => {
  const students = db.prepare('SELECT s.*, u.full_name, u.email FROM students s JOIN users u ON s.user_id = u.id').all();
  res.json(students);
});

// Courses
app.get('/api/courses', authenticateToken, (req, res) => {
  const courses = db.prepare('SELECT c.*, u.full_name as teacher_name FROM courses c LEFT JOIN teachers t ON c.teacher_id = t.id LEFT JOIN users u ON t.user_id = u.id').all();
  res.json(courses);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
