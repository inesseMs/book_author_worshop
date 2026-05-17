const express = require("express")
const router = express.Router()
const authorController=require("../controllers/authorController")

router.post("/login",authorController.login)
router.post("/register",authorController.register)

module.exports = router
