const dotenv = require("dotenv");
dotenv.config();
const express = require("express");

const todoRoute = require("./routes/todo");
const userRoute = require("./routes/user");

const { connectToDatabase } = require("./db/index");

const port = process.env.PORT || 3000;

const cors = require('cors');


const app = express();

//middlewares
app.use(express.json());
app.use(cors());

app.use("/todo",todoRoute);
app.use("/user",userRoute);

connectToDatabase().then(()=>{
    app.listen(port, ()=>{ console.log(`server is running on port ${port}`)});
})




