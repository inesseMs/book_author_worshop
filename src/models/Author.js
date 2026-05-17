const mongoose = require("mongoose")


const authorSchema= new mongoose.Schema({
    id: String,
    name: String,
    email:{type:String, unique:true},
    password:{type:String, required:true}, 



});

const Author=mongoose.model("Author", authorSchema)

module.exports={Author}