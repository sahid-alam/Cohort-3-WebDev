const dotenv = require("dotenv");

const express = require("express");

const todoRoute = require("./routes/todo");
const userRoute = require("./routes/user");  // see notion
const { connectToDatabase } = require("./database");


dotenv.config();e

const app = express();
const port = process.env.PORT;

//middleware

app.use(express.json());

// routes
app.use("/todo", todoRoute)
app.use("/user", userRoute)
connectToDatabase();

app.listen(port, ()=> console.log(`server is running at http://localhost:${port}`));
