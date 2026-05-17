const express=require("express")
const app=express()

require("dotenv").config()
const port=process.env.PORT || 5002
const connectDB=require("./src/config/db")
const authorRoute=require("./src/routes/authorRoute")
const bookRoute=require("./src/routes/bookRoute")

app.use(express.json())

connectDB()
app.use( (req,res,next)=>{
    console.log("received")
    next()
})
app.use("/Author",authorRoute)
app.use("/Book",bookRoute)

app.listen(port,()=>{
    console.log("server is running at port :",port)
})