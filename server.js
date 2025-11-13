// Load express
const express = require("express");

// Create express app
const app = express();

// Use PORT from system or default to 9094
const PORT = process.env.PORT || 9094;

// Create a simple route
app.get("/", (req, res) => {
  res.send("Hello! Your server is running 🚀");
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
