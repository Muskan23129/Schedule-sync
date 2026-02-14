const leave = require("../models/leaverequest");
const { populate } = require("../models/timetable");
const user = require("../models/user");

const handleDashboardPage=async(req,res)=>{
  const msg=req.query.msg;
  // let leaveList;
  let userleave;
  // console.log("token",req.token);
  if(req.token.isAdmin){
  //  leaveList=await leave.find({status:"Approved"});
  userleave=await user.find({isAdmin:{$ne:"true"},
  leaveList:{$exists:true,$not:{$size:0}}}).select("username");
  return res.render("layout",{msg,isAdmin:req.token.isAdmin,user:req.token.username,userleave})
  }else{
    let lecturerequestcometoteacher=await user.findOne({username:req.token.username}).populate({
      path:"leaveLectureRequestCome",
      populate:[{
        path:"lecture"
      },{
        path:"from",
        select:"username"
      }],
      match:{status:{$ne:"reject"}}
    }).select("username leaveLectureRequestCome");
    console.log("lecturerequests",lecturerequestcometoteacher);
    return res.render("layout",{msg,isAdmin:req.token.isAdmin,user:req.token.username,userleave:null,lecturerequestcometoteacher})
  }

  // userleave=userleave.filter((user)=>user.leaveList.length>0)
  // console.log(userleave);
  // console.log(leaveList);
  
}
module.exports={handleDashboardPage};