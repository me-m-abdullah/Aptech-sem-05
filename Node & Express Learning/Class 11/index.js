const express = require('express');
const app = express();

// Middleware: runs for every request
app.use((req, res, next) => {
  console.log('Request received:', req.method, req.url);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/profile', (req, res) => {
  res.send('Profile Page');
});

app.get('/dashboard', (req, res, next) => {
  // Simulate an error
  next(new Error('Something went wrong'));
});

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start the server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
