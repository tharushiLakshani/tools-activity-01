const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

// Home Page
app.get("/", (req, res) => {
  res.send(`
    <h2>Enter Your Name</h2>
    <form method="POST" action="/greet">
      <input type="text" name="username" placeholder="Enter your name"/>
      <button type="submit">Get Greeting</button>
    </form>
  `);
});

// POST request
app.post("/greet", (req, res) => {
  const name = req.body.username;

  res.redirect("/hello?name=" + name);
});

// GET request
app.get("/hello", (req, res) => {
  const name = req.query.name;

  res.send(`<h1>Hello, ${name}!</h1><a href="/">Go Back</a>`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});