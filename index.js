const express = require("express");
const axios = require("axios");

const app = express();

// This line helps you show Nodemon restart in terminal
console.log("Server restarted automatically");

// Home route
app.get("/", (req, res) => {
  res.send("Hello Open Source Lab");
});

// JSON Route
app.get("/api/info", (req, res) => {
  res.json({
    name: "NPM Lab",
    subject: "Open Source Technology",
    semester: "BE 6th Sem"
  });
});

// Axios Demo Route
app.get("/api/user", async (req, res) => {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");
    res.json(response.data);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});