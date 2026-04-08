const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Serve HTML automatically
app.use(express.static("public"));

// Handle form
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    res.send(`<h2>Welcome ${name} 🎉</h2>`);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
