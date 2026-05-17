const {Author}=require("../models/Author")

class authorController{
    async login (req,res,next) {
        try {
            const {email, password}=req.body;
            if(!email || !password){
                const newError= new Error("all fields are required")
                newError.status=400
                throw newError
            }

            res.json({ message: "login endpoint hit" })
        } catch (error) { 
            console.log(req.body)
            next(error)
        }
    }

    async register (req,res,next) {
        try {
            const {id,name,email,password}=req.body
            const newAuthor=await Author.create({id,name,email,password});

            res.status(201).json(newAuthor)

        } catch (error) {
            console.log(req.body)
            next(error)
        }
    }
}

module.exports= new authorController();