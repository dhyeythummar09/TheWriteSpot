const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Blog = require("../models/blog.js");
const { findById } = require("../models/user.js");
const Comment = require("../models/comments.js");

//Setting up where the uploaded files should be stored on server
const fileStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    // cb(null, path.resolve(`./public/uploads/${req.user._id}`));
    cb(null, path.resolve(`./public/uploads`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null , fileName);
  }
});

const upload = multer({ storage : fileStorage});

// Add-Blog Page Render
router.get("/add-new" , (req,res) => {
    return res.render("addBlog.ejs", { user : req.user });
});

// Adding a New Blog
// Multer middleware applied to this route
router.post("/add-new" , upload.single("coverImage") ,async (req,res) => {
  // console.log(req.file);  // contains file-related information
  const {title , body} = req.body;
  const blog = await Blog.create({
    title,
    body,
    createdBy : req.user._id,
    coverImageURL : `/uploads/${req.file.filename}`
  });
  return res.redirect(`/blog/${blog._id}`); 
});

// Adding comments to a Particular Blog
router.post("/comment/:blogId", async (req,res) => {
  const comment = await Comment.create({
      content : req.body.content,
      blogId : req.params.blogId,
      createdBy : req.user._id
  });
  return res.redirect(`/blog/${req.params.blogId}`);
});

// View a Particular(id) Blog
router.get("/:blogId", async (req,res) => {
    const blog = await Blog.findById(req.params.blogId).populate("createdBy");
    const comments = await Comment.find({blogId : req.params.blogId}).populate("createdBy");
    // console.log("Comments : ",comments);
    return res.render("blog.ejs",{
        user : req.user,
        blog,
        comments
    });
});

module.exports = router;