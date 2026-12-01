const { createTask, getTaskById, updateOneTask, getTasks, deleteOneTask } = require("../services/services")


const readAll = (req,res) => {
    res.json({
        success : true,
        Done : false,
        data : getTasks()
    });
}

const addTask = (req,res,next) => {
    try {
        res.json({
            success : true,
            data : "Done",
            data : createTask(req.body)
        })
    } catch (err) {
        (next (err))
    }
}

const readOneTask = (req,res,next) => {
    try {
        res.json({
            success: true,
            data:getTaskById(req.params.id)
        });
    } catch (err) {
        (next (err))
    }
}

const update = (req,res,next) => {
    try {
        res.json({
            success : true,
            data : updateOneTask(parseInt(req.params.id), req.body)
        })
    } catch (err) {
        (next (err));
    }
}

const deleteOne = (req,res, next) => {
    try {
        const id = parseInt(req.params.id);
        deleteOneTask(id);
        res.status(204).send();
    } catch (err) {
        (next (err))
    }
}

module.exports = {addTask,readOneTask,readAll,update,deleteOne};