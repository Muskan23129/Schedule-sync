const mongoose=require("mongoose");
const Timetable = require("./timetable");
const Leave = require("./leaverequest");

const userschema=mongoose.Schema(
  {
    username:{
      type:String,
      required:true,
    },email:{
      type:String,
      required:true,
      unique:true
    },
    password:{
      type:String,
      required:true,
    },
    isAdmin:{
      type:Boolean,
      default:false,
      required:true,
    },
    lectureList:[{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Lecture"
    }],
    // timetable:{
    //   type:mongoose.Schema.Types.ObjectId,
    //   ref:Timetable,
    // }
    // ,adjustmentPossible:{
    //   type:Boolean,
    //   default:true
    // },
    // adjustmentPossibleDays:{
    //   type:Array,
    //   default:["monday","tuesday","wednesday","thursday","friday","saturday"]
    // },
  leaveList:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Leave"

  }],
  leaveLectureRequestCome:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"LectureAdjustment"
  }],
  addjustmentList:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Lecture"
  }],
 
  }
)
module.exports=mongoose.model("User",userschema);