const mongoose = require("mongoose")


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    authorID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
        required: true,
    },
});

const Book=mongoose.model("Book", bookSchema)

module.exports={Book}