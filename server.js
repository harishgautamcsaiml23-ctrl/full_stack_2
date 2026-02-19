const http = require("http");
const fs = require("fs");
const url = require("url");
const path = require("path");

const PORT = 3000;
const filePath = path.join(__dirname, "notes.txt");

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    // ROUTE 1: Add Note
    if (pathname === "/add" && req.method === "GET") {

        if (!query.note) {
            res.writeHead(400, { "Content-Type": "text/plain" });
            return res.end("400 Bad Request - Note parameter missing");
        }

        const note = query.note + "\n";

        fs.appendFile(filePath, note, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error writing file");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Note Added Successfully");
        });
    }

    // ROUTE 2: Show Notes
    else if (pathname === "/notes" && req.method === "GET") {

        fs.readFile(filePath, "utf8", (err, data) => {

            if (err || data.trim() === "") {
                res.writeHead(200, { "Content-Type": "text/plain" });
                return res.end("No Notes Found");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end(data);
        });
    }

    // ROUTE 3: Clear Notes
    else if (pathname === "/clear" && req.method === "GET") {

        fs.writeFile(filePath, "", (err) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error clearing file");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("All Notes Deleted");
        });
    }

    // 404
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Route Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});