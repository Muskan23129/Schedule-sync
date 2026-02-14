const express=require("express");
const { handlesignup, handlelogin,handlesignuppost, handleloginpost } = require("../controllers/loginsigup");
const verifyuser=require("../middlewares/auth")
const loginsignuprouter=express.Router();
// loginsignuprouter.get("/timetable",handleTimetable)
loginsignuprouter.get("/login",handlelogin);
loginsignuprouter.post("/login",handleloginpost);
loginsignuprouter.get("/",handlesignup);
loginsignuprouter.post("/",handlesignuppost);

module.exports=loginsignuprouter;