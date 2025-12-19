const JWT = require("jsonwebtoken");
const secretKey = "backEnd@BloggingApp";   // confidential key used to generate and verify JWT tokens

//Generating JWT Token
function createTokenForUser(user) {
    const payload = {
        fullName : user.fullName,
        _id : user._id,
        email : user.email,
        profileImageURL : user.profileImageURL,
        role : user.role
    };
    const token = JWT.sign(payload , secretKey);
    return token;
}

function validateToken(token) {
    const payload = JWT.verify(token , secretKey);
    return payload;
}

module.exports = {createTokenForUser ,  validateToken};