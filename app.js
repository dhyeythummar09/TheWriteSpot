require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 8000;

//For Cookie Parsing
const cookieParser = require("cookie-parser");

//Routes
const userRoute = require("./routes/user.js");
const blogRoute = require("./routes/blog.js");

// setting the view engine as EJS
app.set("view engine" , "ejs");
app.set('views' , path.resolve('./views'));

//starting the server
app.listen(PORT , () => console.log(`Server started at PORT : ${PORT}`));

// MongoDb Connection
mongoose.connect(process.env.MONGO_URL)
  .then((err) => console.log("MongoDB connected!"));

//Database-Models
const Blog = require("./models/blog.js");

// Middleware
// 1) to parse JSON data
app.use(express.json());

// 2) to parse form data
app.use(express.urlencoded( {extended : false} ));

// 3)Middleware to parse cookies
app.use(cookieParser());

// 4) User Authentication
const {checkForAuthenticationCookie} = require("./middlewares/authentication.js");
app.use(checkForAuthenticationCookie("token"));

// 5) Middleware to serve files in public folder statically
app.use(express.static(path.resolve('./public')));

// rendering Home Page
app.get("/",async (req, res) => {
  const allBlogs = await Blog.find({}); 
  res.render("home.ejs", {
    user : req.user,           // passing user to Home Page
    blogs : allBlogs
  });
});

app.use("/user", userRoute);
app.use("/blog", blogRoute);
