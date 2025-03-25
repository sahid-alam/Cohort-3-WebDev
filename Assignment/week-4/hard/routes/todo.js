const { Router } = require("express");
const router = Router();

const { Todo } = require("../database")
const adminMiddleware = require("../middleware/user"); // added authentication mid

// todo Routes
router.post('/', adminMiddleware, async (req, res) => {
    // Implement todo creation logic
    try {
        const { title, description, completed, dueDate, priority } = req.body;
        console.log(req.userID)
        if (!title || !description ) {
            return res.status(401).json({ message: "Title and description is required!"})
        }
        const newTodo = await Todo.create({
            title,
            description,
            completed,
            dueDate,
            priority,
            userId: req.userID
        })
        res.status(201).json({message: "Todo created successfully", todo: newTodo})
    } catch (err) {
        res.status(500).json({message: "error creating todo", error: err.message})
    }
});

//update to
router.put('/:id', adminMiddleware, async (req, res) => {
    // Implement update todo  logic
    try {
        const { id } = req.params;  // or req.params.id.
        const { title, description, completed, dueDate, priority } = req.body;

        const updatedTodo = await Todo.findByIdAndUpdate(
            {_id: id, userID: req.userID},
            { title, description, completed, dueDate, priority},
            {new: true}
        )

        if(!updatedTodo){
            return res.status(404).json({ message: "todo not found"})
        }
        res.json({ message: "Todo updated successfully!"})
    } catch (err){
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

router.delete('/', adminMiddleware, async (req, res) => {
    // Implement delete todo logic
    try{
        const todoId = req.userID;

        const deleteTodo = await Todo.findByIdAndDelete(
            {userID: todoId}
        )
        if(!deleteTodo){
            return res.status(404).json({error: "Todo not found or not authorized"})
        }
        res.json({ message: "Todo deleted successfully" });
    } catch (err){
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

router.delete('/:id', adminMiddleware, async (req, res) => {
    // Implement delete todo by id logic
    try{
        const id = req.params.id;

        const deleteTodo = await Todo.findByIdAndDelete(
            {_id:id, userID: req.userID}
        )
        if(!deleteTodo){
            return res.status(404).json({error: "Todo not found or not authorized"})
        }
        res.json({ message: "Todo deleted successfully" });
    } catch (err){
        res.status(500).json({ message: "Server error", error: err.message });
    }
});


router.get('/', adminMiddleware, async (req, res) => {
    // Implement fetching all todo logic
    try {   
        const todo = await Todo.find({userId: req.userID})
        res.json({ todo: todo})
    } catch (err) {
        res.status(500).json({message: "server error", error: err.message})
    }
});

router.get('/:id', adminMiddleware, async (req, res) => {
    // Implement fetching todo by id logic
    try {   
        const {id} = req.params;
        const todo = await Todo.findOne({_id: id, userId: req.userID})
        if (!todo) {
            return res.status(404).json({ error: "Todo not found or not authorized" });
        }
        res.json({ todo: todo})
    } catch (err) {
        res.status(500).json({message: "server error", error: err.message})
    }
});

module.exports = router;