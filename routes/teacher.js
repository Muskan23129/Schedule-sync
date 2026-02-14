const express=require("express");
const verifyuser=require("../middlewares/auth");
const teacherRouter=express.Router();
const {handleApplyLeave,handleApplyLeavePost,handlelecturerequest
}=require("../controllers/teacherController")
teacherRouter.get("/applyLeave",verifyuser,handleApplyLeave);
teacherRouter.post("/applyLeave",handleApplyLeavePost);
teacherRouter.get("/leaverequest/:task/:id",handlelecturerequest);
module.exports=teacherRouter;