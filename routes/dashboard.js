let express=require("express");
let dashboardRouter=express.Router();
let verifyuser=require("../middlewares/auth.js")
let {handleDashboardPage}=require("../controllers/dashboardController.js")
let {getCalendar,getCalendarData}=require("../controllers/adminController.js")
dashboardRouter.get("/",verifyuser,handleDashboardPage);
dashboardRouter.get("/calendar",verifyuser,getCalendar);
dashboardRouter.get("/calendardata",verifyuser,getCalendarData);

module.exports=dashboardRouter;