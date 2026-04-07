const open = require("open").default;
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/eventDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/events", require("./routes/eventRoutes"));
app.use("/register", require("./routes/registrationRoutes"));

app.listen(5000, async () => {
  console.log("Server running on port 5000");

  await open("http://localhost:5000");
});