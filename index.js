const express = require("express");
const fs = require("fs");
// const mongoose = require("mongoose");
//const users = require("./MOCK_DATA.json");

const {connectMongoDb} = require("./connection");

const userRouter = require("./routes/user")

const app = express();
const PORT = 8000;

//connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-1 ");

// Middleware - Plugin
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  console.log("hello from middleware 1");
  next();
});

//Routes
app.use("/user", userRouter);

app.listen(PORT, () => console.log(`Server Started at PORT ${PORT}`));