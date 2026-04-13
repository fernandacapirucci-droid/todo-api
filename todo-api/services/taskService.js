const { createTaskModel } = require('../models/taskModel');

let tasks = [];
let idCounter = 1;

const addTask = (title) => {
    const task = createTaskModel(title);
    task.id = idCounter++;
    tasks.push(task);
    return task;
};

const getTasks = () => {
    return tasks;
};

const updateTask = (id, title) => {
    const task = tasks.find(t => t.id === id);

    if (!task) return null;

    task.title = title;
    return task;
};

const deleteTask = (id) => {
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) return false;

    tasks.splice(index, 1);
    return true;
};

module.exports = {
    addTask,
    getTasks,
    updateTask,
    deleteTask
};