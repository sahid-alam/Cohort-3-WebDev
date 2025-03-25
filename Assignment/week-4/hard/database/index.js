const mongoose = require('mongoose')

// Connect to MongoDB
const connectToDatabase = async () => {
    try {
        await mongoose.connect("mongodb+srv://sahidalam2709:<password>@cluster0.jod3z.mongodb.net/task-app-backend");
        console.log("Database Connected");
    } catch (error) {
        console.log("Database Connection failed ", error);

    }
}

// Define schemas
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const UserSchema = new Schema({
    // Schema definition here
    username: String,
    email: {type: String, unique: true},
    password: String
});

const TodoSchema = new Schema({
    // Schema definition here
    userId: ObjectId,
    title: String,
    description: String,
    completed: Boolean,
    dueDate: Date,
    priority: String,
    createdAt: { type: Date, default: Date.now }  //
});

const User = mongoose.model('User', UserSchema);
const Todo = mongoose.model('Todo', TodoSchema);

module.exports = {
    connectToDatabase,
    User,
    Todo
}