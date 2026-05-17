const { Book } = require("../models/Book")
const { param } = require("../routes/authorRoute")

class bookController {
    async getBook(req, res, next) {
        try {
            const data = await Book.find()
                .populate({
                    path: "authorID",
                    select: "name email",
                })
                .select("title description authorID")

            res.json(data)
        } catch (error) {
            console.log(req.body)
            next(error)
        }
    }

    async createBook(req,res,next){
        try {
            const {title, description, authorID}=req.body
            const newBook= await Book.create({title, description, authorID})
            res.status(201).json(newBook)
        } catch (error) {
            next(error)
        }
    }

    async getOneBook(req,res,next){
        try {
            const {id}=req.body
            const data= await Book.findById(id).populate({path:"authorID", select:"name"})
            res.json(data)
        } catch (error) {
            next(error)
        }
    }
}

module.exports = new bookController()