const express=require("express");
const verifyuser=require("../middlewares/auth");
const { postTimeTableForm,getteacherleaves,handleadjreqtoteacher,handleAdjustment, getCalendar,getCalendarData, getTimeTableForm,getApproveLeavePage ,updateLeaveStatus,getLectureOnDay,sendleaverequesttoteacher} = require("../controllers/adminController");
const adminRouter=express.Router();
adminRouter.get("/adjustmentrequest/:leaveid/:lectureid/:teacherid/:fromteacherid",sendleaverequesttoteacher);
adminRouter.get("/getdaylecturetoadjust/:id/:day",getLectureOnDay)
adminRouter.post("/adjreqtoteacher",handleadjreqtoteacher)
adminRouter.get("/timetable/getform",getTimeTableForm);
adminRouter.get("/approveleave",getApproveLeavePage);
adminRouter.get("/updateStatus/:task/:id",updateLeaveStatus);
adminRouter.get("/adjustment/:id",handleAdjustment);
adminRouter.get("/getuserleaverequest/:id",getteacherleaves);
// adminRouter.post("/timetable/postform",postTimeTableData);
adminRouter.post("/timetable/postform",postTimeTableForm);
module.exports=adminRouter;