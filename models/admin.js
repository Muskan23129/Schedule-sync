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
    leavetohandle:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Leave",
    status:{
      type:String,
      default:"Pending"
    },
    lectureToAdjust:[{
      type:mongoose.Schema.Types.ObjectId,
      ref:"lecture",
      status:{
        type:String,
        default:"Pending"
      }
    }]

  }],
 
  }
)
module.exports=mongoose.model("User",userschema);