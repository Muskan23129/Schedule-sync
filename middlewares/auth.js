const jwt=require("jsonwebtoken");
const User=require("../models/user");
const dotenv=require("dotenv");
dotenv.config();
const verifyuser=async (req,res,next)=>{
//  console.log("the token",req.cookies);
 let tokens=req.cookies.token;
 try{
 if(!tokens){
  return res.redirect("/login?msg=login to generate token")
 }else{
  let token=jwt.verify(tokens,process.env.SECRET_KEY);
  // console.log("final token",token);
  if(token){
    let user=await User.findOne({_id:token.id});
    if(user)
    token=user;
    else{
      res.clearCookie("token")
      return res.redirect("/login?msg=invalid token")
    }
  }
  req.token=token;
 }
// console.log(token);
 next();
}catch(err){
if(err.name=="TokenExpiredError"){
  res.clearCookie("token");
  return res.redirect("/login?msg=token expired login to generate again");
}
}
}
module.exports=verifyuser;