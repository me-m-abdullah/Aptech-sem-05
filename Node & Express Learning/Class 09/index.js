// Node.js File Stream Examples
const fs = require('fs');
const http = require('http');

// ========================
// Example 1: Basic File Read
// ========================
// const server = http.createServer((req, res) => {
//     const rstream = fs.createReadStream("input.txt");
//     rstream.on("data", (chunk) => res.write(chunk));
//     rstream.on("end", () => res.end());
//     rstream.on("error", (err) => {
//         console.error(err);
//         res.statusCode = 500;
//         res.end("File not found or cannot be read");
//     });
// });

// ========================
// Example 2: Serve Different Files Based on URL
// ========================
// const server = http.createServer((req, res) => {
//     let filePath = "";
//     if (req.url === "/") filePath = "input.txt";
//     else if (req.url === "/about") filePath = "about.txt";
//     else {
//         res.statusCode = 404;
//         res.end("Page not found");
//         return;
//     }
//     const rstream = fs.createReadStream(filePath);
//     rstream.on("data", (chunk) => res.write(chunk));
//     rstream.on("end", () => res.end());
//     rstream.on("error", (err) => {
//         console.error(err);
//         res.statusCode = 500;
//         res.end("Error reading file");
//     });
// });

// ========================
// Example 3: Stream File as HTML
// ========================
// const server = http.createServer((req, res) => {
//     res.setHeader("Content-Type", "text/html");
//     const rstream = fs.createReadStream("index.html"); // Create a simple HTML file
//     rstream.on("data", (chunk) => res.write(chunk));
//     rstream.on("end", () => res.end());
//     rstream.on("error", (err) => {
//         console.error(err);
//         res.statusCode = 500;
//         res.end("<h1>File not found</h1>");
//     });
// });

// ========================
// Example 4: Using Pipe Method (Simpler Stream)
// ========================
const server = http.createServer((req, res) => {
    const rstream = fs.createReadStream("input.txt");
    rstream.pipe(res); // Automatically handles data and end events
    rstream.on("error", (err) => {
        console.error(err);
        res.statusCode = 500;
        res.end("Error reading file");
    });
});

// Start the server
server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
