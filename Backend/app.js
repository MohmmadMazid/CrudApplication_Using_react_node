 
const path = require("path");
const express = require("express");
const app = express();
const db = require("./utilityFunction/dbstart")
const port = 5000;
const cors  = require("cors");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


var corsOptions = {
 "origin": "http://localhost:5173/",
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "preflightContinue": false,
  "optionsSuccessStatus": 204 
}

app.use(cors())

const student = require("./router/user.router")

app.use("/student",student);

app.listen(port,()=>{
    console.log("app is running on port 5000")
})

