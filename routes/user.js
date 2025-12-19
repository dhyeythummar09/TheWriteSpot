const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { handleUserSignUp , handleUserLogin , handlePasswordResetFlow} = require("../controllers/user.js");

// Login Page Render
router.get("/login", (req,res) => {
    return res.render("login.ejs");
});

const fileStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/images`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}-ProfileImage`;
    cb(null , fileName);
  }
});

const upload = multer({ storage : fileStorage});

// Sign-Up Page Render
router.get("/signup" ,(req,res) => {
    return res.render("signup.ejs");
});

// User Profile Page Render
router.get("/userProfile" ,(req,res) => {
    res.render("userProfile.ejs");
});

// User Logout
router.get("/logout", (req , res) => {
    res.clearCookie("token");
    return res.redirect("/user/login");
});

// User Login
router.post("/login", handleUserLogin);

// User SignUp
router.post("/signup" , upload.single("profileImage"),handleUserSignUp);

// Reset Passowrd Page Render
router.get("/reset-password", (req,res)=> {
    return res.render("resetPassword.ejs", {
        email : "",
        tokenSent: false
    });
});

router.post("/reset-password" , handlePasswordResetFlow);

module.exports = router;