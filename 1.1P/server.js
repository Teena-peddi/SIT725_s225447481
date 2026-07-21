const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Add two numbers
app.get("/add", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({
        operation: "Addition",
        firstNumber: a,
        secondNumber: b,
        result: a + b
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});