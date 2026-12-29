const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 8081;
const liveReloadClients = new Set();

fs.watch(path.join(__dirname, "condition.js"), () => {
    for (const response of liveReloadClients) {
        response.write("data: reload\n\n");
    }
});

const server = http.createServer((request, response) => {
    if (request.url === "/condition.js" || request.url === "/app.js") {
        fs.readFile(path.join(__dirname, "condition.js"), (error, content) => {
            if (error) {
                response.writeHead(404);
                response.end("condition.js not found");
                return;
            }

            response.writeHead(200, {
                "Content-Type": "text/javascript",
                "Cache-Control": "no-store"
            });
            response.end(content);
        });
        return;
    }

    if (request.url === "/live-reload") {
        response.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
        });
        response.write("data: connected\n\n");
        liveReloadClients.add(response);
        request.on("close", () => liveReloadClients.delete(response));
        return;
    }

    if (request.url === "/" || request.url === "/index") {
        response.writeHead(200, {
            "Content-Type": "text/html",
            "Cache-Control": "no-store"
        });
        response.end(`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>JavaScript Practice</title>
</head>
<body>
    <script src="/condition.js"></script>
    <script>
        const liveReload = new EventSource("/live-reload");
        liveReload.onmessage = () => location.reload();
    </script>
</body>
</html>`);
        return;
    }

    response.writeHead(404);
    response.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
    console.log(`Running at http://localhost:${port}`);
});
