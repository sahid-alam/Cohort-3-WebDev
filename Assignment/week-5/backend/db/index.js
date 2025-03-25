const mongoose = require("mongoose")

const connectToDatabase = async () => {
    try {
        await mongoose.connect("mongodb+srv://sahidalam2709:<password>@cluster0.jod3z.mongodb.net/taskify")
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection failled", error);
    }
}

// defining schema
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const userSchema = new Schema({
    email: {type: String, unique: true},
    password: String
})

const todoSchema = new Schema({
    userId: ObjectId,
    title: String,
    completed: Boolean
})

const User = mongoose.model("User", userSchema);
const Todo = mongoose.model('Todo', todoSchema);

module.exports = {
    User, Todo, connectToDatabase
}
