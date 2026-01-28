const express = require('express');
const app = express();

// Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom middleware: logs every request
app.use((req, res, next) => {
  console.log(`${req.method} request to ${req.url}`);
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
  next(new Error('Something went wrong on Dashboard'));
});

// Route to demonstrate receiving POST data
app.post('/submit', (req, res) => {
  const { name, email } = req.body;
  res.send(`Received submission: Name = ${name}, Email = ${email}`);
});

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

// Start the server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
