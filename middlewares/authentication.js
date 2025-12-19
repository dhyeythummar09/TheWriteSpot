const {createTokenForUser ,  validateToken} = require("../services/auth.js");

function checkForAuthenticationCookie(cookieName) {
  return (req,res,next) => {
    const tokenCookieValue = req.cookies[cookieName];    
    if(!tokenCookieValue){
        return next();
    }   
    try{
        const userPayload = validateToken(tokenCookieValue);
        req.user = userPayload;
        res.user = userPayload;
        return next();
    }
    catch(err){
        return next();
    }
  }
}

module.exports = {checkForAuthenticationCookie};