import express from "express";
const port = 3000;
const server = express();
server.get("/", (req, res) => {
    res.send("Welcome to the server");
});
server.listen(port, () => {
    console.log(`Server running: http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map