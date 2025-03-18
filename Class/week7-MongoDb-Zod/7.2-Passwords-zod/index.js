const express = require("express");
const app = express();

const { UserModel, TodoModel } = require("./db");

const { auth, JWT_SECRET } = require("./auth");
const jwt = require("jsonwebtoken");

const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://sahidalam2709:<password>@cluster0.jod3z.mongodb.net/todo-app-databaase")

const bcrypt = require("bcrypt");

const { z } = require("zod");

app.use(express.json());

app.post("/signup", async function(req, res) {

    // for input validation
    // tell zod what should your schema look like
    const requiredBody = z.object({
        email: z.string().min(3).max(100).email(),
        password: z.string().min(3).max(30),
        name: z.string().min(3).max(100)
    })

    // now parsing the data

    // const parseDate = requiredBody.parse(req.body);
    // above fn will either return you the data or  throw and error so have to put inside try catch

    const parseDataWithSuccess = requiredBody.safeParse(req.body);  // calling the safeParse fn
    // it will return you a object { succes:  true | false, data: {}, errors: [] }

    if(!parseDataWithSuccess.success){
        res.status(403).json({
            message: "Incorrect format",
            error: parseDataWithSuccess.error
        })
        return
    }

    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;

    let errThrown = false;
    try {
    const hashPassword = await bcrypt.hash(password, 6);
    console.log(hashPassword);

    await UserModel.create({
        email: email,
        password: hashPassword,
        name: name
    });
    } catch(e){
        errThrown = true;
        res.json({
            message: "User already exists"
        })
    }
    
    if(!errThrown){
        res.json({
            message: "You are signed up"
        })
    }
});


app.post("/signin", async function(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    const response = await UserModel.findOne({
        email: email
    });

    if(!response){
        res.status(401).json({
            message: 'User does not exist'
        })
        return
    }

    // compare the hash
    const passwordMatch = await bcrypt.compare(password, response.password)

    if (passwordMatch) {
        const token = jwt.sign({
            id: response._id.toString()
        }, JWT_SECRET);

        res.json({
            token
        })
    } else {
        res.status(403).json({
            message: "Incorrect creds"
        })
    }
});


app.post("/todo", auth, async function(req, res) {
    const userId = req.userId;
    const title = req.body.title;
    const done = req.body.done;

    await TodoModel.create({
        userId,
        title,
        done
    });

    res.json({
        message: "Todo created"
    })
});


app.get("/todos", auth, async function(req, res) {
    const userId = req.userId;

    const todos = await TodoModel.find({
        userId
    });

    res.json({
        todos
    })
});

app.listen(3000);