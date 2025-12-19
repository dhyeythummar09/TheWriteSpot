const User = require("../models/user.js");
const crypto = require('crypto');
const nodemailer = require('nodemailer');


async function handleUserSignUp(req , res){
    const {fullName , email , password} = req.body;
    await User.create({
        fullName,
        email,
        password,
        profileImageURL : `/images/${req.file.filename}`
    });
    return res.redirect("/user/login");
}

async function handleUserLogin(req , res){
    const {email,password} = req.body;
    try{
        const token = await User.matchPasswordAndGenerateToken(email,password);
        //generating a cookie
        res.cookie("token" , token);
        // console.log(`User : ${user}\n`);
        return res.redirect("/");
    }
    catch(err) {
        return res.render("login.ejs" , {
            error : "Incorrect Email or Password!"
        });
    }
}


async function handlePasswordResetFlow(req,res) {
    const { email, resetToken, newPassword, confirmPassword } = req.body;

    // CASE 1: Token not submitted yet — user is requesting reset
    if (!resetToken && !newPassword && !confirmPassword) {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).render("resetPassword.ejs", {
                error: "No User with this Email Found!",
                email : "",
                tokenSent: false
            });
        }

        // Generate and save reset token
        const token = crypto.randomBytes(20).toString("hex");
        user.resetToken = token;
        user.resetTokenExpiration = Date.now() + 5 * 60 * 1000;
        await user.save();

        // Send token via email
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "dhyeythummar9.dev@gmail.com",
                pass: "yppd dwxx rgix qxni",
            },
        });

        const fiveMinLater = new Date(Date.now() + 5 * 60 * 1000);
        const ist = new Date(fiveMinLater.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
        const hours = ist.getHours();
        const minutes = ist.getMinutes();
        const seconds = ist.getSeconds();

        await transporter.sendMail({
        from: '"TheWriteSpot Support" <dhyeythummar9.dev@gmail.com>',
        to: user.email,
        subject: "Password Reset Token",
        text: `Your password reset token is: ${token} which is valid till ${hours}:${minutes}:${seconds} IST`,
        });

        return res.render("resetPassword", {
        tokenSent: true,
        email: email,
        message : `The token sent to your Email : ${email} is valid till ${hours}:${minutes}:${seconds} IST`
        });
    }
    // CASE 2: Token + passwords submitted → attempt reset
    const user = await User.findOne({
        email,
        resetToken,
        resetTokenExpiration: { $gt: Date.now() },
    });
    if (!user) {
        return res.status(404).render("resetPassword.ejs", {
        error: "Invalid or expired token",
        email: email,
        tokenSent: true
        });
    }

    if (newPassword !== confirmPassword) {
        return res.render("resetPassword.ejs", {
        error: "Passwords do not match!",
        tokenSent: true,
        email,
        });
    }
        
    user.password = newPassword; // Pre-save hook will hash it
    user.resetToken = undefined;
    user.resetTokenExpiration = undefined;
    await user.save();

    res.render("login.ejs", { message: "Password Reset Successful! Please log in." });
}

module.exports = { handleUserSignUp , handleUserLogin ,handlePasswordResetFlow};