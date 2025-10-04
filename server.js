const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const path = require('path');
const app = express();
const PORT = 3000;

// ✅ MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'pass123', // change if your MySQL has a password
  database: 'project'
});

db.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL');
  }
});

// ✅ Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Registration route
app.post('/register', (req, res) => {
  const { fName, lName, email, password } = req.body;

  if (!email || !password || !fName || !lName) {
    return res.send(`<script>alert("All fields are required!"); window.location.href='/login.html';</script>`);
  }

  const checkQuery = 'SELECT * FROM users WHERE email = ?';
  db.query(checkQuery, [email], (err, results) => {
    if (err) {
      console.error('Error checking email:', err);
      return res.send(`<script>alert("Database error."); window.location.href='/login.html';</script>`);
    }

    if (results.length > 0) {
      return res.send(`<script>alert("Email already exists."); window.location.href='/login.html';</script>`);
    }

    const insertQuery = 'INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)';
    db.query(insertQuery, [fName, lName, email, password], (err) => {
      if (err) {
        console.error('Insert error:', err);
        return res.send(`<script>alert("Registration failed."); window.location.href='/login.html';</script>`);
      }

      return res.send(`<script>alert("✅ Registration successful! Please login."); window.location.href='/login.html';</script>`);
    });
  });
});

// ✅ Login route
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send(`<script>alert("Please enter Email and Password."); window.location.href='/login.html';</script>`);
  }

  const loginQuery = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(loginQuery, [email, password], (err, results) => {
    if (err) {
      console.error('Login error:', err);
      return res.send(`<script>alert("Server error"); window.location.href='/login.html';</script>`);
    }

    if (results.length > 0) {
      return res.redirect('/menu.html'); // 🎯 Redirect on success
    } else {
      return res.send(`<script>alert("Invalid credentials."); window.location.href='/login.html';</script>`);
    }
  });
});

// ✅ Payment order route (optional if not using yet)
// Add if needed

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
