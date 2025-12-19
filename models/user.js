const mongoose = require("mongoose");
const crypto = require('crypto');
const {createTokenForUser} = require("../services/auth.js");

// defining a user schema
const userSchema = new mongoose.Schema({
    fullName : {
        type : String, 
        required : true
    },
    email : {
        unique: true,
        type : String,
        required : true
    },
    salt : {
        type : String,
    },
    password : {
        type : String,
        required : true
    },
    profileImageURL : {
        type: String,
        default : "../public/images/defaultUserImage.png"
    },
    role : {
        type : String,
        enum : ["USER" , "ADMIN"],
        default : "USER"
    },
    resetToken : {type : String},
    resetTokenExpiration: {type : Date}
  },  
  { timestamps : true }
);

// Do something before saving...
userSchema.pre('save', function (next) {
  // `this` refers to the current document
  const user = this; // this ==> current user

  // Generating a salt
  const salt = crypto.randomBytes(16).toString('hex');

  if(!user.isModified("password"))  return next();

  // Hash the password using HMAC + salt as key
  const hashedPassword = crypto
  .createHmac('sha256', salt)  // using salt as key
  .update(user.password)
  .digest('hex');

  user.password = hashedPassword;
  user.salt = salt;
  
  next(); // Move on to actually saving
});

userSchema.static("matchPasswordAndGenerateToken" , async function (email , password){
    const user = await this.findOne({ email });
    if(!user) throw new Error("User Not Found!!");

    const salt = user.salt;
    const hashedPassword = user.password;

    const userProvidedHash = crypto
    .createHmac('sha256', salt)  
    .update(password)
    .digest('hex');

    if(hashedPassword !== userProvidedHash) throw new Error("Incorrect Password!!");

    const token = createTokenForUser(user);
    return token;
});

// creating a user model
const User = mongoose.model("user" , userSchema);

module.exports = User;