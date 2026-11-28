const { findAll, findById, create, updateTask, deleteTask } = require("../models/taskModel")


const getTasks = () => {
    findAll();
} 

const getTaskById = (id) => {
    const task = findById(parseInt(id));
    if(!task) {
        console.log(task)
        const err = new Error (`Task ${id} Not Found`);
        err.status = 404;
        throw err;
    }

    return task;
}

const createTask = (data) => {
    if(!data.title){
        const err = new Error ("Title is required");
        err.status = 400;
        throw err;
    }
    if(!data.description){
        const err = new Error ("Description is required");
        err.status = 400;
        throw err;
    }

    return create(data)
}

const updateOneTask = (id,updates) => {
    const updated = updateTask(id);
    if(!updated){
        const err = new Error(`Task ${id} not found`);
        err.status = 404;
        throw err;
    }

    return updateTask(parseInt(id),updates);
}

const deleteOneTask = (id) => {
    const deleted = deleteTask(parseInt(id));
    if(!deleted) {
        const err = new Error(`Task id ${id} not found`);
        err.status = 404;
        throw err;
    }

    return deleteTask(id);
}

module.exports = {getTasks,getTaskById,createTask, updateOneTask,deleteOneTask}