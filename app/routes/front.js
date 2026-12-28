const express = require('express');
const Todo = require('./../models/Todo');

const router = express.Router();

// Home page route
router.get('/', async (req, res) => {
    try {
        const todos = await Todo.find();
        res.render("todos", {
            tasks: todos.length > 0 ? todos : []
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

// POST - Submit Task
router.post('/', (req, res) => {
    const newTask = new Todo({
        task: req.body.task
    });

    newTask.save()
        .then(() => res.redirect('/'))
        .catch(err => {
            console.log(err);
            res.status(500).send('Error saving task');
        });
});

// DELETE - Destroy todo item
router.delete('/:id', async (req, res) => {
    console.log('DELETE hit:', req.params.id);
    try {
        const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
        if (!deletedTodo) {
            return res.status(404).json({ message: 'Todo not found' });
        }
        res.status(200).json({ message: 'Todo deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});
module.exports = router;