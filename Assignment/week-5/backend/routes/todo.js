const { Router } = require("express");
const router = Router();

const { Todo } = require("../db");

// authentication
const authenticateJwt = require("../middleware/user")
router.use(authenticateJwt)

// create todo
router.post("/", async (req, res) => {
    try {
        const createPayload = req.body;
        if(!createPayload.title){
            return res.status(400).json({
                message: "Title is required"
            })
        }
        console.log("userId" + req.userId);

        const newTodo = await Todo.create({
            userId: req.userId,
            title: createPayload.title,
            completed: false
        })

        res.status(201).json({ message: "Todo created successfully", todo: newTodo})
    } catch (error) {
        res.status(500).json({ message: "error creating todo", error: error.message})
    }
})

//get the todos
router.get('/', async (req, res) => {
    try {   
        const todo = await Todo.find({userId: req.userId})
        res.json({ todo: todo})
    } catch (err) {
        res.status(500).json({message: "server error", error: err.message})
    }
});

// edit todo
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const updatedPayload = req.body;

        // Basic input check
        if (typeof updatedPayload.completed === 'undefined') {
            return res.status(400).json({
                msg: "You must provide a completed status."
            })
        }
        const updatedTodo = await Todo.findByIdAndUpdate(
            {_id: id}, { title: updatedPayload.title, completed: updatedPayload.completed }
        )
        if (!updatedTodo){
            return res.status(404).json({ message: "todo not found"})
        }
        res.json({ message: "Todo updated successfully!"})
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
})

router.delete("/:id", async (req, res) => {
    try{
        const id = req.params.id;

        const deleteTodo = await Todo.findByIdAndDelete(
            {_id:id}
        )
        if(!deleteTodo){
            return res.status(404).json({error: "Todo not found or not authorized"})
        }
        res.json({ message: "Todo deleted successfully" });
    } catch (err){
        res.status(500).json({ message: "Server error", error: err.message });
    }
})

module.exports = router
