const db = require("../config/db");

const findAll = () => {
    return db.tasks;

}

const findById = (id) => {
    return db.tasks.find(t => t.id === id) || null;
};

const create = (data) => {
    const newTask = {
        id: db.tasks.length + 1,
        ...data,
        done: false,
        createdAt : new Date().toDateString()
    }

    db.tasks.push(newTask);
    return newTask;
}

const updateTask = (id,updates) => {
    const task = db.tasks.findIndex(t => t.id === id);
    console.log(task);
    if (task === -1){ return null};
    db.tasks[task] = {...db.tasks[task],...updates,id};
    return db.tasks[task];
}

const deleteTask = (id) => {
    const deleted = db.tasks.find(t => t.id === id);
    if(!deleted) return false;
    db.tasks = db.tasks.filter((u) => u.id !== id);
    return true;
}
module.exports = {findAll,findById,create,updateTask,deleteTask};