const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: {
        required: true,
        type : String
    },
    body: {
        type : String,
        required : true
    },
    coverImageURL: {
        type : String
    },
    createdBy: {
        required: true,
        type : mongoose.Schema.Types.ObjectId, 
        ref : "user",
    } },
    {timestamps : true}
);

const Blog = mongoose.model("blog", blogSchema);

module.exports = Blog;