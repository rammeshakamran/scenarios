const express = require("express");

const app = express();
const PORT = 5000;

// Route 1
app.get("/", (req, res) => {
  res.send("Welcome to Allied Software Engineers Internship");
});

// Route 2
app.get("/api/company", (req, res) => {
  res.json({
    company: "Allied Software Engineers",
    location: "Pakistan"
  });
});

// Route 3
app.get("/api/intern", (req, res) => {
  res.json({
    name: "Rameesha Kamran",
    domain: "Web Development, DevOps",
    batch: "Internship Batch 2026",
    supervisor: "Muhammad Ahsan Ali"
  });
});

// Route 4
app.get("/api/tasks", (req, res) => {
  res.json([
    {
      id: 1,
      task: "Create Express Server"
    },
    {
      id: 2,
      task: "Create API Routes"
    },
    {
      id: 3,
      task: "Test APIs in Browser/Postman"
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
