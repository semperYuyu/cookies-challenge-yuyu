const express = require("express");
const cookieParser = require("cookie-parser");
const fs = require("fs");
const app = express();
const port = 1256;

let file = fs.readFileSync("./index.html", "utf8");
app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  res
    .status(200)
    .send(
      'There is no page here !!! go to <a href="http://localhost:1256/login">login</a>!!!',
    );
});
app.get("/login", (req, res) => {
  console.log("omg someones there ");
  res.status(200).send(file);
});

app.post("/login", (req, res, next) => {
  let { user } = req.body;
  console.log(" what the ");
  if (user === "") {
    console.log("buh");
    res.status(501);
  }

  res.cookie("user", user);
  res.status(200).send("cookie !");
  next();
});
app.get("/hello", (req, res) => {
  let { user } = req.cookies;

  if (!user) {
    res.status(501).send("you didnt log in !!!");
  }

  res.status(200).send(`Welcome, ${user}`);
});

app.listen(port, () =>
  console.log(`app is listen at http://localhost:${port}/ :D`),
);
