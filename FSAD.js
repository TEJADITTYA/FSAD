const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());

// POST API
app.post("/api/hello", (req, res) => {
  const username = req.body.username;

  // Save to simple JSON database
  fs.writeFileSync("data.json", JSON.stringify({ name: username }));

  res.json({ message: "Hello " + username + "!" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
