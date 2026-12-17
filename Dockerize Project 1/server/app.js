const express = require("express");
const path = require("path");

const app = express();

// to read the json
app.use(express.json());

// to read the url data
app.use(express.urlencoded({ extended: true }));

//
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.status(200).json("server is running..");
});

app.listen(3001, () => {
  console.log("Server is listing PORT => ", 3001);
});
