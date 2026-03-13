const express = require("express");
const path = require("path");
const app = express();

const PORT = 3000;

// serve static files
app.use(express.static(path.join(__dirname)));

app.use(express.urlencoded({ extended: true }));

// root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/form.html"));
});

// form submission route
app.post("/greet", (req, res) => {
  const name = req.body.name || "";
  res.redirect(`/public/result.html?name=${encodeURIComponent(name)}`);
});

// start the server
app.listen(PORT, () => {
  console.log(`App is running on http://localhost:${PORT}`);
});