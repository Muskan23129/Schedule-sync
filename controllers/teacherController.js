const User=require("../models/user");
const Leave=require("../models/leaverequest");
const LectureAdjustment = require("../models/lectureadjustment");
const handleApplyLeave=async(req,res)=>{
  const user=req.token.username;
  const msg=req.query.msg;
  let leaves=await User.findOne({username:user}).populate("leaveList"
  );
  console.log(user)
  // console.log(leaves);
// let leaverequest=await Leave.findOne({teacher:user._id});
  // res.render("layout",{msg,content:"pages/applyLeave",isAdmin:req.token.isAdmin,user:leaves.username,leaves});
  res.render("partials/pages/applyLeave",{
    msg,leaves
  },(err,data)=>{
    res.send(data);
  })
}
const handleApplyLeavePost=async (req,res)=>{
  let leave;
  // console.log("i got run");
  const {teachername,reason,from,to,subject,courseCode}=req.body;
 console.log("the post data",{teachername,reason,from,to,subject,courseCode});
 let fromdate=new Date(from);
 let fromday=fromdate.getDay(fromdate);
 let todate=new Date(to);
 let today=fromdate.getDay(todate);
  let user=await User.findOne({username:teachername});
  // console.log("day",datefrom,datefrom.getDay())
  if(!user){
    // console.log("i got  no user in db")
    return res.json({msg:"teacher not found"})}
  else{
    let alreadyapplied=await Leave.findOne(
    {$or:[
      {from},
      {to},
      {from,to}
    ]}
    );
    if(alreadyapplied){
     return res.json({msg:"leavee already set"})
    }else{
    leave=await Leave.create({
      teacher:user._id,teachername,reason,from,to,subject,courseCode,status:"Pending"
    })

    // leave.teachername=user.username;
    user.leaveList.push(leave._id);
    await user.save();
    console.log(user.username);
    console.log("leave data",leave);
    return res.json({msg:"leave applied sucessfully",leave});
  }
}
  // const leave=Leave.create({

  // })
 
}
const handlelecturerequest=async(req,res)=>{
  console.log(req.params);
  let {task,id}=req.params;
  let data;
  if(task=="accept"){
    data=await LectureAdjustment.findOneAndUpdate({_id:id},{$set:{status:`${task}`},$push:{addjustmentList:id}},{new:true});
  }else{
    data=await LectureAdjustment.findOneAndUpdate({_id:id},{status:`${task}`},{new:true});
  }
  console.log(data);
  res.json({data});
}
module.exports={handleApplyLeave,handleApplyLeavePost,handlelecturerequest};