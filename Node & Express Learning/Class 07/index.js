// Import the 'http' module
const http = require('http');

// Create the HTTP server
const server = http.createServer((req, res) => {
    // Home page route
    if (req.url === "/") {
        res.setHeader("Content-Type", "text/html");
        res.write(`
            <h1>Welcome to My Website</h1>
            <p>Hello Abdullah!</p>
            <p><a href="/about">About</a> | <a href="/contact">Contact</a></p>
        `);
        res.end();
    } 
    // About page route
    else if (req.url === "/about") {
        res.setHeader("Content-Type", "text/html");
        res.write(`
            <h1>About Me</h1>
            <p>My name is Abdullah. I am a Node.js learner!</p>
            <p><a href="/">Home</a> | <a href="/contact">Contact</a></p>
        `);
        res.end();
    } 
    // Contact page route
    else if (req.url === "/contact") {
        res.setHeader("Content-Type", "text/html");
        res.write(`
            <h1>Contact Me</h1>
            <p>Email: abdullah@example.com</p>
            <p><a href="/">Home</a> | <a href="/about">About</a></p>
        `);
        res.end();
    } 
    // Handle 404 for unknown routes
    else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html");
        res.write(`
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <p><a href="/">Go Back Home</a></p>
        `);
        res.end();
    }
});

// Start the server on port 3000
server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
