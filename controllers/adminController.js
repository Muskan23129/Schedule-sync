const Leave = require("../models/leaverequest");
const User = require("../models/user");
const lecture = require("../models/lecture");
const Timetable = require("../models/timetable");
const user = require("../models/user");
const LectureAdjustment = require("../models/lectureadjustment");
const handleadjreqtoteacher=(req,res)=>{
res.json(req.body)
}
const getCalendar = async (req, res) => {
  let user = null;
  console.log(" i am working fine");
  if (req.token.isAdmin) {
    let users = await User.find({ isAdmin: false }, "username");
    // let sendtimetabledata = {};
    return res.render(
      "partials/pages/adminCalendar",
      { isAdmin: req.token.isAdmin, user, users },
      (err, data) => {
        // console.log(data);
        if(err)return res.status(500).send("render error"+ err.msg);
        res.send(data);
      }
    );
    // console.log(users);
  }
};
// const getApproveLeavePage=async(req,res)=>{
//   let leaves=await Leave.find({});
//   console.log("i got run");
//   console.log("leaves",leaves);
//   res.render("partials/pages/admin/approveLeave",{leaves},(err,data)=>{
//     if(err)res.status(500).send("render error");
//     else{
//       console.log("ther rendered",data);
//        res.send(data);}
//   })
// }
const getApproveLeavePage=async(req,res)=>{
  let leave=await Leave.find({});
  res.render("partials/pages/admin/approveLeave",{leave},(err,data)=>{
    if(err)res.status(500).send(`render error ${err.message}`)
    else {res.send(data)}
  })
}
let handleAdjustment=async (req,res)=>{
  console.log("i got run")
  console.log(req.params.id);
  let id=req.params.id;
  let leave=await Leave.findOne({_id:id});
 console.log(leave,leave.from,leave.to);
 let fromdate=new Date(leave.from);
 let fromday=fromdate.getDay();
 let todate=new Date(leave.to);
 let today=todate.getDay();
 console.log(fromday,today)
  let userlecture=await User.findOne({
    username:leave.teachername
  }).populate({
    path:"lectureList",
    match:{
      day:{$gte:fromday,$lte:today}
    }
  }).select("lectureList")
  
  
let lectureToAdjust=userlecture.lectureList;
 let adjustmentpossible={};
 for(let lec of lectureToAdjust){

  let teacherfree=await user.find({
    _id:{$ne:userlecture._id},
    isAdmin:false,
    lectureList:{
      $not:{
        $elemMatch:{
          day:lec.day,
          lectureNo:lec.lectureNo
        }
      }
    }
  }).select("username _id")
  if(!adjustmentpossible[lec.day]){
    adjustmentpossible[lec.day]={};
  }
  adjustmentpossible[lec.day][lec.lectureNo]=teacherfree;
 }
  // console.log(userlecture);

 res.render("partials/pages/admin/leaveshow",{adjustmentpossible},(err,data)=>{
  if(err)res.status(500).send("render error")
  else res.send(data)
 })
  // res.json(adjustmentpossible);
}
let updateLeaveStatus=async (req,res)=>{

const {task,id}=req.params;
// if(task=="reject")
let leaverequest=await Leave.findOne({_id:id});
if(task=="reject"){
  leaverequest.status="Rejected"
}else if(task=="approve"){
  leaverequest.status="Approved";
}
await leaverequest.save();
// console.log("this is getting run");
// console.log(task,id);
res.json({leave:leaverequest})
}
const getCalendarData = async (req, res) => {
  console.log("i got run");
  let msg = req.query.msg;
  // console.log(req.token);
  //  console.log("query",req.query.user);
  // let sendtimetabledata = {};
  // let timetabledata;
  let user;
  if (req.token.isAdmin) {
  
    user = req.query.user;
  } else {
    console.log("not admin")
    user = req.token.username;
  }
  console.log(user);
  let users = await User.find({ isAdmin: false });
  let userdata = await User.findOne({ username: user }).populate({path:'lectureList',
    select:"lectureNo subject roomNo day"
  });
  if (!userdata) {
    return res.render(
      "partials/pages/adminCalendar",
      { msg, isAdmin: req.token.isAdmin, user, users },
      (err, data) => {
        if (err) {
          console.error("Render error:", err);
          return res.status(500).send("Render error");
        } else {
          res.send(data);
        }
      }
    );
  }
  // if(userdata.isAdmin){
  //   return res.redirect()
  // }
  // if (!userdata.timetable) {
  //   timetabledata = await Timetable.create({ teacher: userdata._id });
  //   userdata.timetable = timetabledata._id;
  //   await userdata.save();
  //   console.log("user not have timetable", timetabledata);
  // } else {
  //   timetabledata = await Timetable.findOne({
  //     _id: userdata.timetable,
  //   }).populate({
  //     path: "monday tuesday wednesday thursday friday saturday",
  //     select: "subject roomNo lectureNo",
  //   });
    // console.log("timetabledata is there",timetabledata);
    // sendtimetabledata = timetabledata;
    // sendtimetabledata.monday = padToEight(timetabledata.monday || []);
    // sendtimetabledata.tuesday = padToEight(timetabledata.tuesday || []);
    // sendtimetabledata.wednesday = padToEight(timetabledata.wednesday || []);
    // sendtimetabledata.thursday = padToEight(timetabledata.thursday || []);
    // sendtimetabledata.friday = padToEight(timetabledata.friday || []);
    // sendtimetabledata.saturday = padToEight(timetabledata.saturday || []);
  // }
  // console.log("user data",sendtimetabledata);
  return res.render(
    "partials/pages/adminCalendar",
    {
      msg,
      isAdmin: req.token.isAdmin,
      users,
      user: userdata,
    },
    (err, data) => {
      if (err) {
        console.error("Render error:", err);
        return res.status(500).send("Render error at the last");
      }
      res.send(data);
    }
  );
};
// const handleDashboardPage=(req,res)=>{
//   const msg=req.query.msg;
//   // console.log("token",req.token);
//   res.render("layout",{msg,isAdmin:req.token.isAdmin,user:req.token.username})
// }
// const handleApplyLeave=async(req,res)=>{
//   const user=req.query.user;
//   const msg=req.query.msg;
//   let leaves=await User.findOne({username:user}).populate("leaveList",
//   );
//   // console.log(leaves);
// // let leaverequest=await Leave.findOne({teacher:user._id});
//   res.render("layout",{msg,content:"pages/applyLeave",isAdmin:req.token.isAdmin,user:leaves.username,leaves});
// }
// const handleApplyLeavePost=async (req,res)=>{
//   let leave;
//   // console.log("i got run");
//   const {teachername,reason,from,to,subject,courseCode}=req.body;
//  // console.log("the post data",{teachername,reason,from,to,subject,courseCode});
//   let user=await User.findOne({username:teachername});
//   if(!user){
//     // console.log("i got  no user in db")
//     return res.json({msg:"teacher not found"})}
//   else{
//     leave=await Leave.create({
//       teacher:user._id,reason,from,to,subject,courseCode,status:"pending"
//     })
//     // leave.teachername=user.username;
//     user.leaveList.push(leave._id);
//     await user.save();
//     console.log(user.username);
//     console.log("leave data",leave);
//      res.json({msg:"leave applied sucessfully",leave,teachername:user.username});
//   }
//   // const leave=Leave.create({

//   // })

// }
const getTimeTableForm = (req, res) => {
  let msg = req.query.msg;
  let id = req.query.id;
  // console.log("sending form page");
  // console.log(req.token.isAdmin);
  // let isAdmin=req.token.isAdmin;
  // if(isAdmin){
  // res.render("layout",{msg,content:"pages/uploadTable.ejs",isAdmin:req.token.isAdmin,user:req.token.username});}
  // else{
  //   return res.redirect("/dashboard");
  // }
  // res.send("hello");
  // console.log("id",id);
  res.render("partials/pages/uploadTable", { id,msg }, (err, data) => {
    if (err) {
      console.error(err);
      res.status(500).send("render error");
    } else {
      // console.log(data);
      res.send(data);
    }
  });
};
const lecturestartend = (lecture) => {
  switch (lecture.lectureNo) {
    case "1": {
      lecture.start = "9 Am";
      lecture.end = "9.45Am";
      break;
    }
    case "2": {
      lecture.start = "9.45Am";
      lecture.end = "10.30Am";
      break;
    }
    case "3": {
      lecture.start = "10.30Am";
      lecture.end = "12.15Pm";
      break;
    }
    case "4": {
      lecture.start = "12.15Pm";
      lecture.end = "1 Pm";
      break;
    }
    case "5": {
      lecture.start = "2 Pm";
      lecture.end = "2.45 Pm";
      break;
    }
    case "6": {
      lecture.start = "2.45Pm";
      lecture.end = "3.30 Pm";
      break;
    }
    case "7": {
      lecture.start = "3.30 Pm";
      lecture.end = "4.15 Pm";
      break;
    }
    case "8": {
      lecture.start = "4.15Pm";
      lecture.end = "5 Pm";
      break;
    }
  }
  return lecture;
};
// const postTimeTableForm = async (req, res) => {
//   const { teacher, subject, lectureno, roomno, day } = req.body;
//   // console.log(req.body);
//   const key = `adjustmentpossible${day}`; // like adjustmentpossibleMonday

//   let userfound = await User.findOne({ _id: teacher });

//   if (!userfound) {
//     return res.json({ status: "not found" });
//   }

//   if (!userfound.isAdmin) {
//     let lec = {
//       day,
//       lectureNo: lectureno,
//       teacher: userfound._id,
//       subject: subject,
//       roomNo: roomno,
//     };

//     let lecdata = lecturestartend(lec);

//     let timetable = await Timetable.findOne({ teacher: userfound._id });

//     if (!timetable) {
//       timetable = await Timetable.create({ teacher: userfound._id });
//       userfound.timetable = timetable._id;
//       await userfound.save();
//     }
//     let length = timetable[key].length;
//     // console.log(length);
//     if (userfound.adjustmentPossible) {
//       if (length !== 0) {
//         // Check if the lectureNo is in the adjustment list (means it's still available)
//         if (timetable[key] && timetable[key].includes(lectureno)) {
//           // Create the lecture
//           lec = await lecture.create(lecdata);
//           // res.json({ lec })
//           // Ensure timetable[day] array is initialized
//           if (!Array.isArray(timetable[day])) {
//             timetable[day] = [];
//           }

//           // Add lecture ID to timetable[day]
//           timetable[day].push(lec._id);

//           // Remove that lecture number from adjustment list
//           timetable[key] = timetable[key].filter((val) => val != lectureno);

//           await timetable.save();

//           return res.json({ lec, timetable, username: userfound.username });
//         } else {
//           return res.json({ msg: "Lecture already set or not adjustable" });
//         }
//       } else {
//         userfound.adjustmentPossibleDays =
//           userfound.adjustmentPossibleDays.filter((days) => days != day);
//         let length = userfound.adjustmentPossibleDays.length;
//         if (length == 0) {
//           userfound.adjustmentPossible = false;
//           await userfound.save();
//         }
//         await userfound.save();
//       }
//     }
//   } else {
//     return res.json({ msg: "Your timetable cannot be set" });
//   }
// };
// const postTimeTableForm = async (req, res) => {
//   const { teacher, subject, lectureno, roomno, day } = req.body;
 
// console.log("i got run here i am running")
//   let userfound = await User.findOne({ _id: teacher });

//   if (!userfound) {
//     return res.json({ status: "not found" });
//   }

//   if (!userfound.isAdmin) {
//     let lec = {
//       day,
//       lectureNo: lectureno,
//       teacher: userfound._id,
//       subject: subject,
//       roomNo: roomno,
//     };

//     let lecdata = lecturestartend(lec);


//     if (userfound.adjustmentPossible) {
//       if (userfound.adjustmentPossibleDays.includes(day)) {
      
//         console.log(" i am running possible lecture can be free and set on that lectuer no")  ;
//     let timetable = await Timetable.findOne({ teacher: userfound._id }).select(`${day}`).populate({path:day,
//      select:"lectureNo"
//     });
// // console.log("populated day",timetable);
//     if (!timetable) {
//       timetable = await Timetable.create({ teacher: userfound._id });
//       userfound.timetable = timetable._id;
//       await userfound.save();
//     }
//     if (!Array.isArray(timetable[day])) {
//   timetable[day] = [];
// }
//     // else{
     
//       let alreadysetlecture=timetable[day].find((lec)=>lec.lectureNo==lectureno);
//       timetable[day].forEach((lec)=>{
//         console.log(lectureno);
//         console.log("no",lec.lectureNo,lec.lectureNo==lectureno);
//       })
//       console.log(timetable[day],alreadysetlecture);
//       if(alreadysetlecture){
//         console.log("not set on that lecture no")
//         return res.json({msg:"already set lecture on that lecture no"})
//       }else{
//             lec = await lecture.create(lecdata);
//               timetable[day].push(lec._id);
//                    await timetable.save();
//           if(timetable[day].length===8){
//             userfound.adjustmentPossibleDays=userfound.adjustmentPossibleDays.filter((days)=>days!=day);
//             await userfound.save();
//           }
//           return res.json({ lec, timetable, username: userfound.username });
//       }

//       } else {
//        let length = userfound.adjustmentPossibleDays.length;
//         if (length == 0) {
//           userfound.adjustmentPossible = false;
//           await userfound.save();
        

//         }
//         console.log("that day timetable full");
//          return res.json({ msg: "Lectures already set not adjustable on that day"});
//       }
//     }
//    else {
//     console.log("fun timetable")
//     return res.json({ msg: "adjustment not possible timetable full" });
//   }}
// };
const sendleaverequesttoteacher=async(req,res)=>{
let {leaveid,lectureid,teacherid,fromteacherid}=req.params;
// console.log("leave",leaveid,"lecture",lectureid,"id",teacherid);
let senderteacher=await User.findOne({_id:fromteacherid});
let lecturerequested=await lecture.findOne({_id:lectureid});
let lecturerequestalreadysend=await LectureAdjustment.findOne(
{lecture:lectureid})
console.log("sender",senderteacher,"lecture",lecturerequested,"lecture already set",lecturerequestalreadysend);
if(lecturerequestalreadysend){
  console.log("lecture request aleready send",lecturerequestalreadysend);
  return res.send({msg:"lecture request aleady send"})
}else{
let leaverequest=await LectureAdjustment.create({
  lecture:lectureid,
  from:fromteacherid,
  to:teacherid,
})
let receiverteacher=await User.findOneAndUpdate({_id:teacherid},{$push:{leaveLectureRequestCome:leaverequest._id}} ,{new:true});
console.log("created",leaverequest);
// if(!leaverequest){
//   return res.json({msg:"leave request already send"})
// }
// console.log(senderteacher[0].username);
res.json({from:senderteacher.username,to:receiverteacher.username,subject:lecturerequested.subject,lectureno:lecturerequested.lectureNo,day:lecturerequested.day});
}
// return res.json({leave,lecture,teacher});
}
const getteacherleaves=async (req,res)=>{
// console.log(req.params.id);
let user=await User.findOne({_id:req.params.id}).populate({
  path:"leaveList",
  match:{
    status:"Approved"
  }
}).select("leaveList");
user.leaveList.forEach((leave) => {
  let leavefrom = new Date(leave.from).getDay();
  let leaveto = new Date(leave.to).getDay();
  leave.leavefrom = leavefrom;
  leave.leaveto = leaveto;
});

// res.json(user);
// console.log("the user",user);
res.render("partials/pages/admin/leaveshow",{user},(err,data)=>{
  if(err) return res.status(500).send("render error")
  else {
// console.log("the data",data)
res.send(data);
}
})
}
const getLectureOnDay = async (req, res) => {
  let id = req.params.id;
  let day = req.params.day;

  let user = await User.findOne({ leaveList: id }).populate([{
    path: "lectureList",
    match: { day: day },
    select: "day subject roomNo lectureNo"
  }]).select("username lectureList adjustmentList");

  if (!user) return res.status(404).json({ message: "User not found" });
  if(user.adjustmentList&&!user.adjustmentList.length==0){ return res.json({msg:"you can not take leave"})}
  let useradjustmentdata = user.toObject();

  for (let i = 0; i < user.lectureList.length; i++) {
    let lec = user.lectureList[i];
    let adjustment=await LectureAdjustment.findOne({lecture:user.lectureList[i]}).populate(
      [{
        path:"from",
        select:"username"
      },{
        path:"to",
        select:"username"
      },{
        path:"lecture"
      }]
    );
    
   
    if(adjustment!=null){
     adjustment={
      from:adjustment.from.username,
      to:adjustment.to.username,
      day:adjustment.lecture.day,
      lectureno:adjustment.lecture.lectureNo,
      subject:adjustment.lecture.subject
    }}
     console.log(adjustment);
    let allTeachers = await User.find({
      isAdmin: { $ne: true },
      _id: { $ne: user._id }
    }).populate({
      path: "lectureList",
      select: "day lectureNo"
    }).select("username");

    // ⬇️ Teachers who DO NOT have lecture at that day and time
    let availableTeachers = allTeachers.filter(teacher =>
      !teacher.lectureList.some(l =>
        l.day === lec.day && l.lectureNo === lec.lectureNo
      )
    );
    let data;
    if(adjustment!=null){
     data={teacher :availableTeachers,adjustment}
    }else{
     data={teacher :availableTeachers}
    }
    useradjustmentdata.lectureList[i].data={data
    };
    
  }

  res.json({ useradjustmentdata });
};

// const getLectureOnDay = async (req, res) => {
//   let id = req.params.id;
//   let day = req.params.day;

//   let user = await User.findOne({ leaveList: id }).populate({
//     path: "lectureList",
//     match: { day: day },
//     select: "day subject roomNo lectureNo"
//   }).select("username lectureList");

//   if (!user) return res.status(404).json({ message: "User not found" });

//   // Convert to plain object so we can add new fields
//   let useradjustmentdata = user.toObject();

//   let i = 0;
//   for (let lec of user.lectureList) {
//    let teacheravailabel = await User.find({
//   isAdmin: { $ne: true },
//   _id: { $ne: user._id },

// }).populate({
//   path:"lectureList",
//   match:{
//     day:{$ne: lec.day},
//     lectureNo:{$ne: lec.leactureNo}
//   },
//   select:"_id"
// }).select("username");


//     // Save to plain object
//     useradjustmentdata.lectureList[i].teacher = teacheravailabel;

//     i++;
//   }
// console.log(useradjustmentdata);
//   res.json({ useradjustmentdata });
// };

const postTimeTableForm = async (req, res) => {
  const { teacher, subject, lectureno, roomno, day } = req.body;
 
console.log("i got run here i am running")
  let userfound = await User.findOne({ _id: teacher }).populate({
    path:"lectureList",
    select:"roomNo lectureNo subject day"
  });
// console.log(userfound);
  if (!userfound) {
    return res.json({ status: "not found" });
  }

  if (!userfound.isAdmin) {
      // else{
      let lecturesetalready=userfound.lectureList.find(lecture=>lecture.day==day&&lecture.lectureNo==lectureno)
      // console.log(lecturesetalready)
      if(lecturesetalready){
        return res.json({msg:"lecture already set on that day"})
      }
      let roomavailable=await lecture.find({day,lectureNo:lectureno,roomNo:roomno});
      if(roomavailable.length!=0){
        return res.json({mag:"room not available"})
      }
    let lec = {
      day,
      lectureNo: lectureno,
      teacher: userfound._id,
      subject: subject,
      roomNo: roomno,
    };

    let lecdata = lecturestartend(lec);
  
    let lectureCreated=await lecture.create(lecdata);
    userfound.lectureList.push(lectureCreated._id);
    // console.log(userfound);

    await userfound.save();
    return res.json({lectureCreated,user:userfound.username});
  // }
    // return res.redirect(`/calendardata/?user=${userfound.username}`);
    // res.json({lectureCreated,username})
//     if (userfound.adjustmentPossible) {
//       if (userfound.adjustmentPossibleDays.includes(day)) {
      
//         console.log(" i am running possible lecture can be free and set on that lectuer no")  ;
//     let timetable = await Timetable.findOne({ teacher: userfound._id }).select(`${day}`).populate({path:day,
//      select:"lectureNo"
//     });
// // console.log("populated day",timetable);
//     if (!timetable) {
//       timetable = await Timetable.create({ teacher: userfound._id });
//       userfound.timetable = timetable._id;
//       await userfound.save();
//     }
//     if (!Array.isArray(timetable[day])) {
//   timetable[day] = [];
// }
//     // else{
     
//       let alreadysetlecture=timetable[day].find((lec)=>lec.lectureNo==lectureno);
//       timetable[day].forEach((lec)=>{
//         console.log(lectureno);
//         console.log("no",lec.lectureNo,lec.lectureNo==lectureno);
//       })
//       console.log(timetable[day],alreadysetlecture);
//       if(alreadysetlecture){
//         console.log("not set on that lecture no")
//         return res.json({msg:"already set lecture on that lecture no"})
//       }else{
//             lec = await lecture.create(lecdata);
//               timetable[day].push(lec._id);
//                    await timetable.save();
//           if(timetable[day].length===8){
//             userfound.adjustmentPossibleDays=userfound.adjustmentPossibleDays.filter((days)=>days!=day);
//             await userfound.save();
//           }
//           return res.json({ lec, timetable, username: userfound.username });
//       }

//       } else {
//        let length = userfound.adjustmentPossibleDays.length;
//         if (length == 0) {
//           userfound.adjustmentPossible = false;
//           await userfound.save();
        

//         }
//         console.log("that day timetable full");
//          return res.json({ msg: "Lectures already set not adjustable on that day"});
//       }
//     }
  //  else {
  //   console.log("fun timetable")
  //   return res.json({ msg: "adjustment not possible timetable full" });
  // }
}
};
// const handleTimeTablePost=async(req,res)=>{
//   const {teacher,subject,lectureno,roomno,day}=req.body;
//    const key = `adjustmentpossible${day}`;
//   let userfound=await User.findOne({username:teacher});

//   if(!userfound){
//     return res.json({status:"not found"})
//   }else{
//     if(!userfound.isAdmin){
//     let lec={
//       lectureNo:lectureno ,
//         teacher:userfound._id,
//         subject:subject,
//         roomNo:roomno,
//     }
//     let lecdata=lecturestartend(lec);
//     // lec=await lecture.create(lecdata);
//     //if(lec){
//       // let data=(day[lectureno]=lec._id);
//       let index=parseInt(lectureno-1);
//       // let updatedtimetable=await Timetable.findOneAndUpdate({teacher:userfound._id},{ $set: { [`${day}.${index}`]: lec._id } },{
//       //   new:true,upsert:true
//       // });
//       let updatedtimetable;
//       let timetable=await Timetable.findOne({teacher:userfound._id});
//       if(!timetable){
//         timetable=await Timetable.create({teacher:userfound._id});
//          userfound.timetable=timetable._id;
//         await userfound.save();
//       }
//       let adjustmentpossible=timetable[key].length;
//       if(adjustmentpossible!=8){
//         if(timetable[day][index]==null){
//            lec=await lecture.create(lecdata);
//           //  timetable= await Timetable.findOne({teacher:userfound._id});
//       //     updatedtimetable=await Timetable.findOneAndUpdate({teacher:userfound._id},{ $set: { [`${day}.${index}`]: lec._id } },{
//       //   new:true,upsert:true
//       // });

// if (!Array.isArray(timetable[key])) {
//   timetable[key] = []; // initialize it if it's undefined or not an array
// }
//           timetable[day].push(lec._id);

// timetable[key] = timetable[key].filter((val) => val != lectureno);
// // await timetable[key].save();
//           await timetable.save();
//           await console.log(timetable);
//         }
//         else{
//           return res.json({msg:"already set"})
//         }
//       }else{
//         userfound.addjustmentPossibleDays=userfound.addjustmentPossibleDays.filter((availabelday)=>availabelday!=day);
//         await userfound.save();
//       }

//       return res.json({lec,timetable,username:userfound.username});
//     //}
//     // if(lec)return res.json({lec});
//   }else{
//     res.json({msg:"your time table can not be set"})
//   }
//   }
//   console.log(teacher,from,to,subject,lectureno,roomno);
// }
module.exports = {

  getCalendar,
  handleadjreqtoteacher,
  getCalendarData,
  getTimeTableForm,
  postTimeTableForm,
  getApproveLeavePage,
  updateLeaveStatus,handleAdjustment,getteacherleaves,getLectureOnDay,sendleaverequesttoteacher
};
