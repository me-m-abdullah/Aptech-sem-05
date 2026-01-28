const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    let filePath = "";

    switch(req.url) {
        case "/":
        case "/home":
            filePath = path.join(__dirname, "index.html");
            break;
        case "/services":
            filePath = path.join(__dirname, "services.html");
            break;
        case "/contact":
            filePath = path.join(__dirname, "contact.html");
            break;
        default:
            filePath = path.join(__dirname, "404.html");
            res.writeHead(404, { "Content-Type": "text/html" });
            break;
    }

    // Serve the HTML file
    if (!res.headersSent) {
        res.writeHead(200, { "Content-Type": "text/html" });
    }
    fs.createReadStream(filePath).pipe(res);
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
