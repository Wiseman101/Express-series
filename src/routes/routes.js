const router = require("express").Router();
const ctrl = require("../controllers/controllers")

router.post("/add", ctrl.addTask);
router.get("/find/:id", ctrl.readOneTask);
router.get("/", ctrl.readAll);
router.patch("/update/:id", ctrl.update);
router.delete("/delete/:id", ctrl.deleteOne)


module.exports = router;