const express = require("express")
const router = express.Router()
const bookController=require("../controllers/bookController")

router.get("/",bookController.getBook)
router.post("/", bookController.createBook)
router.post("/getOne", bookController.getOneBook)


module.exports = router
