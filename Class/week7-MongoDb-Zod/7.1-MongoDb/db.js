const mongoose = require('mongoose')
const Schema = mongoose.Schema;

// to use the object id import it from mongoode
const ObjectId = Schema.ObjectId;

const user = new Schema({
    // block you from sending same email again,
    email: {type: String, unique: true},
    password: String,
    name: String
});

const todo = new Schema({
    description: String,
    done: Boolean,
    userId: ObjectId
});

// mongoose.model lets you insert data
// first is the name of the collection in the db, second is the name of the schema
const UserModel = mongoose.model('users',user);
const TodosModel = mongoose.model('todos',todo);

// now we have to exprot these modeles, so that can import into main file (index.js)
// here we are exporting a object, can export a string or numbur anything
module.exports = {
    UserModel: UserModel,
    TodosModel: TodosModel
}